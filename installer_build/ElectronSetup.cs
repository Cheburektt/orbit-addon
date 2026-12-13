using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;

namespace OrbitAddonElectronSetup
{
    internal static class Program
    {
        internal const string AddonName = "Orbit Addon (Electron Antigravity)";
        internal const string AddonVersion = "2.40.0";
        internal static readonly byte[] FooterMagic = Encoding.ASCII.GetBytes("ORBITELEC001"); // 12 bytes

        internal const long ExpectedSidecarBytes = __EXPECTED_SIDECAR_BYTES__L;
        internal const string ExpectedSidecarSha256 = "__EXPECTED_SIDECAR_SHA256__";
        internal const int ExpectedEntryCount = __EXPECTED_ENTRIES__;

        [DllImport("kernel32.dll")]
        private static extern bool AttachConsole(int dwProcessId);

        [STAThread]
        private static int Main(string[] args)
        {
            if (args.Length > 0)
            {
                AttachConsole(-1);
                if (HasFlag(args, "--self-test"))
                {
                    return RunSelfTest();
                }
                if (HasFlag(args, "--install"))
                {
                    string agyDir = GetArgValue(args, "--antigravity-dir") ?? ElectronCore.FindOfficialAntigravityDir();
                    string agyHome = GetArgValue(args, "--root") ?? ElectronCore.DefaultAgyHome();
                    try
                    {
                        ElectronCore.Install(agyDir, agyHome, Console.WriteLine, null);
                        Console.WriteLine("ELECTRON_INSTALL_CLI=OK");
                        return 0;
                    }
                    catch (Exception ex)
                    {
                        Console.Error.WriteLine("ELECTRON_INSTALL_CLI=FAIL " + ex.Message);
                        return 1;
                    }
                }
                if (HasFlag(args, "--uninstall"))
                {
                    string agyDir = GetArgValue(args, "--antigravity-dir") ?? ElectronCore.FindOfficialAntigravityDir();
                    string agyHome = GetArgValue(args, "--root") ?? ElectronCore.DefaultAgyHome();
                    bool purgeData = HasFlag(args, "--purge-data");
                    try
                    {
                        ElectronCore.Uninstall(agyDir, agyHome, purgeData, Console.WriteLine);
                        Console.WriteLine("ELECTRON_UNINSTALL_CLI=OK");
                        return 0;
                    }
                    catch (Exception ex)
                    {
                        Console.Error.WriteLine("ELECTRON_UNINSTALL_CLI=FAIL " + ex.Message);
                        return 1;
                    }
                }
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new ElectronSetupForm());
            return 0;
        }

        private static bool HasFlag(string[] args, string flag)
        {
            foreach (var a in args)
                if (string.Equals(a, flag, StringComparison.OrdinalIgnoreCase)) return true;
            return false;
        }

        private static string GetArgValue(string[] args, string flag)
        {
            for (int i = 0; i < args.Length - 1; i++)
            {
                if (string.Equals(args[i], flag, StringComparison.OrdinalIgnoreCase) && !args[i + 1].StartsWith("--"))
                    return args[i + 1];
            }
            return null;
        }

        private static int RunSelfTest()
        {
            try
            {
                string selfPath = Assembly.GetExecutingAssembly().Location;
                long offset, length;
                if (!ElectronCore.TryReadSfxFooter(selfPath, out offset, out length))
                {
                    Console.Error.WriteLine("SELF_TEST=FAIL missing SFX footer");
                    return 2;
                }
                using (var fs = new FileStream(selfPath, FileMode.Open, FileAccess.Read, FileShare.Read))
                using (var sub = new SubStream(fs, offset, length))
                using (var zip = new ZipArchive(sub, ZipArchiveMode.Read, true))
                {
                    Console.WriteLine("ENTRIES=" + zip.Entries.Count);
                    if (zip.Entries.Count != ExpectedEntryCount)
                    {
                        Console.Error.WriteLine("SELF_TEST=FAIL entry count mismatch: got=" + zip.Entries.Count + " expected=" + ExpectedEntryCount);
                        return 3;
                    }
                    var sc = zip.GetEntry("addon/orbit-addon.exe");
                    if (sc == null) throw new Exception("missing addon/orbit-addon.exe");
                    if (sc.Length != ExpectedSidecarBytes)
                        throw new Exception("sidecar size mismatch");
                    if (zip.GetEntry("electron/qusaElectronBridge.js") == null)
                        throw new Exception("missing electron/qusaElectronBridge.js");
                    if (zip.GetEntry("electron/qusaElectronPreload.js") == null)
                        throw new Exception("missing electron/qusaElectronPreload.js");

                    string sha;
                    using (var s = sc.Open())
                    using (var sha256 = SHA256.Create())
                        sha = BitConverter.ToString(sha256.ComputeHash(s)).Replace("-", "").ToLowerInvariant();
                    Console.WriteLine("SIDECAR_BYTES=" + sc.Length);
                    Console.WriteLine("SIDECAR_SHA256=" + sha);
                    if (!string.Equals(sha, ExpectedSidecarSha256, StringComparison.OrdinalIgnoreCase))
                        throw new Exception("sidecar sha256 mismatch");
                }
                Console.WriteLine("SELF_TEST=OK");
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("SELF_TEST=FAIL " + ex.Message);
                return 1;
            }
        }
    }

    internal sealed class SubStream : Stream
    {
        private readonly Stream _base;
        private readonly long _offset;
        private readonly long _length;
        private long _pos;

        public SubStream(Stream baseStream, long offset, long length)
        {
            _base = baseStream;
            _offset = offset;
            _length = length;
            _pos = 0;
            _base.Seek(_offset, SeekOrigin.Begin);
        }

        public override bool CanRead { get { return true; } }
        public override bool CanSeek { get { return true; } }
        public override bool CanWrite { get { return false; } }
        public override long Length { get { return _length; } }
        public override long Position { get { return _pos; } set { Seek(value, SeekOrigin.Begin); } }

        public override int Read(byte[] buffer, int offset, int count)
        {
            long rem = _length - _pos;
            if (rem <= 0) return 0;
            int n = (int)Math.Min(count, rem);
            _base.Seek(_offset + _pos, SeekOrigin.Begin);
            int read = _base.Read(buffer, offset, n);
            _pos += read;
            return read;
        }

        public override long Seek(long offset, SeekOrigin origin)
        {
            long target = origin == SeekOrigin.Begin ? offset
                : origin == SeekOrigin.Current ? _pos + offset
                : _length + offset;
            _pos = Math.Max(0, Math.Min(_length, target));
            _base.Seek(_offset + _pos, SeekOrigin.Begin);
            return _pos;
        }

        public override void Flush() { }
        public override void SetLength(long value) { throw new NotSupportedException(); }
        public override void Write(byte[] buffer, int offset, int count) { throw new NotSupportedException(); }
    }

    internal static class AsarPatcher
    {
        private sealed class WriteItem
        {
            public bool IsReplacement;
            public long OldOffset;
            public int Size;
            public byte[] ReplacementBytes;
        }

        private static JavaScriptSerializer NewJson()
        {
            var js = new JavaScriptSerializer();
            js.MaxJsonLength = int.MaxValue;
            js.RecursionLimit = 256;
            return js;
        }

        private static Dictionary<string, object> ComputeIntegrity(byte[] data)
        {
            const int blockSize = 4 * 1024 * 1024;
            string fullHash;
            var blocks = new List<string>();
            using (var sha = SHA256.Create())
            {
                fullHash = BitConverter.ToString(sha.ComputeHash(data)).Replace("-", "").ToLowerInvariant();
                if (data.Length == 0)
                {
                    blocks.Add(fullHash);
                }
                else
                {
                    for (int off = 0; off < data.Length; off += blockSize)
                    {
                        int len = Math.Min(blockSize, data.Length - off);
                        blocks.Add(BitConverter.ToString(sha.ComputeHash(data, off, len)).Replace("-", "").ToLowerInvariant());
                    }
                }
            }
            var dict = new Dictionary<string, object>();
            dict["algorithm"] = "SHA256";
            dict["hash"] = fullHash;
            dict["blockSize"] = blockSize;
            dict["blocks"] = blocks;
            return dict;
        }

        public static bool IsAlreadyPatched(string asarPath)
        {
            try
            {
                using (var fs = new FileStream(asarPath, FileMode.Open, FileAccess.Read, FileShare.Read))
                {
                    byte[] pfx = new byte[16];
                    if (fs.Read(pfx, 0, 16) != 16) return false;
                    uint jsonLen = BitConverter.ToUInt32(pfx, 12);
                    if (jsonLen == 0 || jsonLen > 64 * 1024 * 1024) return false;
                    byte[] jb = new byte[jsonLen];
                    if (fs.Read(jb, 0, (int)jsonLen) != (int)jsonLen) return false;
                    string hdr = Encoding.UTF8.GetString(jb);
                    return hdr.IndexOf("qusaElectronBridge.js", StringComparison.OrdinalIgnoreCase) >= 0;
                }
            }
            catch { return false; }
        }

        public static void PatchAsar(string srcAsarPath, string dstAsarPath, byte[] bridgeJsBytes, string preloadAppendJs)
        {
            using (var src = new FileStream(srcAsarPath, FileMode.Open, FileAccess.Read, FileShare.Read))
            {
                byte[] pfx = new byte[16];
                if (src.Read(pfx, 0, 16) != 16)
                    throw new Exception("Некорректный заголовок app.asar");
                uint headerSize = BitConverter.ToUInt32(pfx, 4);
                uint jsonLen = BitConverter.ToUInt32(pfx, 12);
                if (jsonLen == 0 || jsonLen > 64 * 1024 * 1024)
                    throw new Exception("Повреждённый размер заголовка app.asar");

                byte[] jsonBuf = new byte[jsonLen];
                int readTotal = 0;
                while (readTotal < jsonBuf.Length)
                {
                    int n = src.Read(jsonBuf, readTotal, jsonBuf.Length - readTotal);
                    if (n <= 0) throw new Exception("Неожиданный конец заголовка app.asar");
                    readTotal += n;
                }

                long oldBaseOffset = 8L + headerSize;
                var ser = NewJson();
                var root = ser.DeserializeObject(Encoding.UTF8.GetString(jsonBuf)) as Dictionary<string, object>;
                if (root == null || !root.ContainsKey("files"))
                    throw new Exception("Неверная структура JSON внутри app.asar");

                var rootFiles = root["files"] as Dictionary<string, object>;
                if (rootFiles == null || !rootFiles.ContainsKey("dist"))
                    throw new Exception("В app.asar отсутствует папка dist/");
                var distNode = rootFiles["dist"] as Dictionary<string, object>;
                var distFiles = distNode != null ? distNode["files"] as Dictionary<string, object> : null;
                if (distFiles == null)
                    throw new Exception("Некорректная структура dist/ в app.asar");

                Func<string, byte[]> readOldEntry = (name) =>
                {
                    if (!distFiles.ContainsKey(name)) throw new Exception("Не найден dist/" + name + " в app.asar");
                    var entry = distFiles[name] as Dictionary<string, object>;
                    long off = Convert.ToInt64(entry["offset"]);
                    int sz = Convert.ToInt32(entry["size"]);
                    byte[] b = new byte[sz];
                    src.Seek(oldBaseOffset + off, SeekOrigin.Begin);
                    int r = 0;
                    while (r < sz)
                    {
                        int c = src.Read(b, r, sz - r);
                        if (c <= 0) throw new Exception("Ошибка чтения dist/" + name);
                        r += c;
                    }
                    return b;
                };

                // 1. Patch dist/customScheme.js (register agy-theme scheme)
                string csTxt = Encoding.UTF8.GetString(readOldEntry("customScheme.js"));
                if (csTxt.IndexOf("agy-theme", StringComparison.Ordinal) < 0)
                {
                    string marker = "registerSchemesAsPrivileged([";
                    int idx = csTxt.IndexOf(marker, StringComparison.Ordinal);
                    if (idx < 0) throw new Exception("Не найдена точка registerSchemesAsPrivileged в dist/customScheme.js");
                    string inject = "\n        { scheme: 'agy-theme', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },";
                    csTxt = csTxt.Insert(idx + marker.Length, inject);
                }

                // 2. Patch dist/main.js (hook qusaElectronBridge.init())
                string mainTxt = Encoding.UTF8.GetString(readOldEntry("main.js"));
                if (mainTxt.IndexOf("qusaElectronBridge", StringComparison.Ordinal) < 0)
                {
                    mainTxt += "\n// === QUSA_ELECTRON_MAIN ===\ntry { require('./qusaElectronBridge').init(); } catch (e) { console.error('[QusaElectronMain]', e); }\n";
                }

                // 3. Patch dist/preload.js (expose/update window.qusaBridge cleanly on every install)
                string preloadTxt = Encoding.UTF8.GetString(readOldEntry("preload.js"));
                const string pStart = "// === QUSA_ELECTRON_PRELOAD_START ===";
                const string pEnd = "// === QUSA_ELECTRON_PRELOAD_END ===";
                int idxS = preloadTxt.IndexOf(pStart, StringComparison.Ordinal);
                int idxE = idxS >= 0 ? preloadTxt.IndexOf(pEnd, idxS, StringComparison.Ordinal) : -1;
                if (idxS >= 0 && idxE >= 0)
                {
                    preloadTxt = preloadTxt.Substring(0, idxS) + preloadAppendJs + preloadTxt.Substring(idxE + pEnd.Length);
                }
                else if (idxS < 0)
                {
                    preloadTxt += "\n" + preloadAppendJs + "\n";
                }

                var replacements = new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase);
                replacements["dist/customScheme.js"] = Encoding.UTF8.GetBytes(csTxt);
                replacements["dist/main.js"] = Encoding.UTF8.GetBytes(mainTxt);
                replacements["dist/preload.js"] = Encoding.UTF8.GetBytes(preloadTxt);
                replacements["dist/qusaElectronBridge.js"] = bridgeJsBytes;

                // Ensure dist/qusaElectronBridge.js node exists in tree
                if (!distFiles.ContainsKey("qusaElectronBridge.js"))
                {
                    distFiles["qusaElectronBridge.js"] = new Dictionary<string, object>();
                }

                // Walk tree, reassign offsets, collect write items
                var items = new List<WriteItem>();
                long curOffset = 0;

                Action<Dictionary<string, object>, string> walk = null;
                walk = (dirFiles, prefix) =>
                {
                    foreach (var kv in dirFiles)
                    {
                        var node = kv.Value as Dictionary<string, object>;
                        if (node == null) continue;
                        string rel = string.IsNullOrEmpty(prefix) ? kv.Key : (prefix + "/" + kv.Key);
                        if (node.ContainsKey("files"))
                        {
                            var childFiles = node["files"] as Dictionary<string, object>;
                            if (childFiles != null) walk(childFiles, rel);
                        }
                        else if (node.ContainsKey("unpacked") && Convert.ToBoolean(node["unpacked"]))
                        {
                            // Unpacked files live in app.asar.unpacked — do not store in asar payload
                            continue;
                        }
                        else if (node.ContainsKey("link"))
                        {
                            continue;
                        }
                        else
                        {
                            byte[] repl;
                            if (replacements.TryGetValue(rel, out repl))
                            {
                                node["size"] = repl.Length;
                                node["offset"] = curOffset.ToString();
                                node["integrity"] = ComputeIntegrity(repl);
                                items.Add(new WriteItem
                                {
                                    IsReplacement = true,
                                    Size = repl.Length,
                                    ReplacementBytes = repl
                                });
                                curOffset += repl.Length;
                            }
                            else if (node.ContainsKey("offset") && node.ContainsKey("size"))
                            {
                                long oldOff = Convert.ToInt64(node["offset"]);
                                int sz = Convert.ToInt32(node["size"]);
                                node["offset"] = curOffset.ToString();
                                items.Add(new WriteItem
                                {
                                    IsReplacement = false,
                                    OldOffset = oldOff,
                                    Size = sz
                                });
                                curOffset += sz;
                            }
                        }
                    }
                };

                walk(rootFiles, "");

                byte[] newJsonBytes = Encoding.UTF8.GetBytes(ser.Serialize(root));
                int padLen = (4 - (newJsonBytes.Length % 4)) % 4;
                uint newHeaderObjSize = (uint)(4 + newJsonBytes.Length + padLen);
                uint newHeaderSize = (uint)(4 + newHeaderObjSize);

                string tmpOut = dstAsarPath + ".tmp";
                using (var dst = new FileStream(tmpOut, FileMode.Create, FileAccess.Write, FileShare.None))
                {
                    dst.Write(BitConverter.GetBytes(4u), 0, 4);
                    dst.Write(BitConverter.GetBytes(newHeaderSize), 0, 4);
                    dst.Write(BitConverter.GetBytes(newHeaderObjSize), 0, 4);
                    dst.Write(BitConverter.GetBytes((uint)newJsonBytes.Length), 0, 4);
                    dst.Write(newJsonBytes, 0, newJsonBytes.Length);
                    if (padLen > 0) dst.Write(new byte[padLen], 0, padLen);

                    byte[] copyBuf = new byte[256 * 1024];
                    foreach (var it in items)
                    {
                        if (it.IsReplacement)
                        {
                            if (it.Size > 0) dst.Write(it.ReplacementBytes, 0, it.Size);
                        }
                        else if (it.Size > 0)
                        {
                            src.Seek(oldBaseOffset + it.OldOffset, SeekOrigin.Begin);
                            int rem = it.Size;
                            while (rem > 0)
                            {
                                int n = src.Read(copyBuf, 0, Math.Min(copyBuf.Length, rem));
                                if (n <= 0) throw new Exception("Ошибка копирования данных app.asar");
                                dst.Write(copyBuf, 0, n);
                                rem -= n;
                            }
                        }
                    }
                }
            }

            ElectronCore.ReplaceFileWithRetry(dstAsarPath + ".tmp", dstAsarPath);
        }
    }

    internal static class ElectronCore
    {
        public static string DefaultAgyHome()
        {
            return Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                ".gemini",
                "antigravity");
        }

        public static string AddonDir(string agyHome)
        {
            return Path.Combine(agyHome, "rust-addons", "orbit");
        }

        public static string LegacyAddonDir(string agyHome)
        {
            return Path.Combine(agyHome, "rust-addons", "qusa");
        }

        public static string ThemesDir(string agyHome)
        {
            return Path.Combine(agyHome, "custom-themes");
        }

        public static string FindOfficialAntigravityDir()
        {
            string localApp = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
            string[] candidates = new[]
            {
                Path.Combine(localApp, "Programs", "Antigravity"),
                Path.Combine(localApp, "Programs", "antigravity"),
                Path.Combine(pf, "Antigravity"),
            };
            foreach (var c in candidates)
            {
                if (File.Exists(Path.Combine(c, "resources", "app.asar")))
                    return c;
            }
            return Path.Combine(localApp, "Programs", "Antigravity");
        }

        public static bool IsElectronPatched(string agyDir)
        {
            if (string.IsNullOrEmpty(agyDir)) return false;
            string asar = Path.Combine(agyDir, "resources", "app.asar");
            return File.Exists(asar) && AsarPatcher.IsAlreadyPatched(asar);
        }

        public static bool TryReadSfxFooter(string exePath, out long offset, out long length)
        {
            offset = 0;
            length = 0;
            const int footerSize = 8 + 8 + 12;
            using (var fs = new FileStream(exePath, FileMode.Open, FileAccess.Read, FileShare.Read))
            {
                if (fs.Length < footerSize) return false;
                fs.Seek(-footerSize, SeekOrigin.End);
                byte[] buf = new byte[footerSize];
                if (fs.Read(buf, 0, footerSize) != footerSize) return false;
                for (int i = 0; i < Program.FooterMagic.Length; i++)
                    if (buf[16 + i] != Program.FooterMagic[i]) return false;
                offset = BitConverter.ToInt64(buf, 0);
                length = BitConverter.ToInt64(buf, 8);
                return offset > 0 && length > 0 && (offset + length + footerSize == fs.Length);
            }
        }

        private static void StopElectronAndSidecar(string agyDir, Action<string> log)
        {
            string normDir = string.IsNullOrEmpty(agyDir) ? "" : Path.GetFullPath(agyDir).TrimEnd('\\') + "\\";
            foreach (var name in new[] { "Antigravity", "orbit-addon", "qusa-addon" })
            {
                try
                {
                    foreach (var p in Process.GetProcessesByName(name))
                    {
                        try
                        {
                            if (string.Equals(name, "Antigravity", StringComparison.OrdinalIgnoreCase) && !string.IsNullOrEmpty(normDir))
                            {
                                string pPath = p.MainModule != null ? p.MainModule.FileName : null;
                                if (!string.IsNullOrEmpty(pPath) && !pPath.StartsWith(normDir, StringComparison.OrdinalIgnoreCase))
                                    continue;
                            }
                            log("Останавливаю " + name + ".exe (PID " + p.Id + ")...");
                            try { p.CloseMainWindow(); } catch { }
                            if (!p.WaitForExit(2000))
                            {
                                p.Kill();
                                p.WaitForExit(3000);
                            }
                        }
                        catch { }
                    }
                }
                catch { }
            }
        }

        public static void DeleteFileWithRetry(string path)
        {
            for (int i = 0; i < 15; i++)
            {
                try
                {
                    if (!File.Exists(path)) return;
                    File.Delete(path);
                    return;
                }
                catch (IOException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
                catch (UnauthorizedAccessException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
            }
        }

        public static void ReplaceFileWithRetry(string srcTmp, string dst)
        {
            for (int i = 0; i < 15; i++)
            {
                try
                {
                    if (File.Exists(dst)) File.Delete(dst);
                    File.Move(srcTmp, dst);
                    return;
                }
                catch (IOException) { if (i == 14) throw; System.Threading.Thread.Sleep(250); }
                catch (UnauthorizedAccessException) { if (i == 14) throw; System.Threading.Thread.Sleep(250); }
            }
        }

        private static string ComputeSha256(string filePath)
        {
            using (var fs = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (var sha = SHA256.Create())
                return BitConverter.ToString(sha.ComputeHash(fs)).Replace("-", "").ToLowerInvariant();
        }

        public static void Install(string agyDir, string agyHome, Action<string> log, Action<int> progress)
        {
            string selfPath = Assembly.GetExecutingAssembly().Location;
            long offset, length;
            if (!TryReadSfxFooter(selfPath, out offset, out length))
                throw new Exception("Встроенный архив не найден.");

            if (string.IsNullOrEmpty(agyDir) || !File.Exists(Path.Combine(agyDir, "resources", "app.asar")))
                throw new Exception("Не найден официальный Electron Antigravity (resources\\app.asar) в папке: " + agyDir);

            Action<int> report = (p) => { if (progress != null) progress(p); };
            report(5);

            string asarPath = Path.Combine(agyDir, "resources", "app.asar");
            string bakPath = Path.Combine(agyDir, "resources", "app.asar.bak");
            string addonDir = AddonDir(agyHome);
            string themesDir = ThemesDir(agyHome);

            log("Официальный Antigravity: " + agyDir);
            log("Папка сайдкара и тем: " + addonDir);

            StopElectronAndSidecar(agyDir, log);
            Directory.CreateDirectory(addonDir);
            Directory.CreateDirectory(themesDir);

            byte[] bridgeBytes = null;
            string preloadAppend = null;
            int addonCount = 0;
            int themeCount = 0;

            report(15);
            using (var fs = new FileStream(selfPath, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (var sub = new SubStream(fs, offset, length))
            using (var zip = new ZipArchive(sub, ZipArchiveMode.Read, true))
            {
                int total = Math.Max(1, zip.Entries.Count);
                int idx = 0;
                foreach (var entry in zip.Entries)
                {
                    idx++;
                    if (string.IsNullOrEmpty(entry.Name)) continue;
                    string norm = entry.FullName.Replace('\\', '/');

                    if (string.Equals(norm, "electron/qusaElectronBridge.js", StringComparison.OrdinalIgnoreCase))
                    {
                        using (var ms = new MemoryStream())
                        using (var ins = entry.Open())
                        {
                            ins.CopyTo(ms);
                            bridgeBytes = ms.ToArray();
                        }
                        continue;
                    }
                    if (string.Equals(norm, "electron/qusaElectronPreload.js", StringComparison.OrdinalIgnoreCase))
                    {
                        using (var sr = new StreamReader(entry.Open(), Encoding.UTF8))
                            preloadAppend = sr.ReadToEnd();
                        continue;
                    }

                    string destPath = null;
                    if (norm.StartsWith("addon/", StringComparison.OrdinalIgnoreCase))
                    {
                        destPath = Path.Combine(addonDir, norm.Substring("addon/".Length).Replace('/', '\\'));
                        addonCount++;
                    }
                    else if (norm.StartsWith("themes/", StringComparison.OrdinalIgnoreCase))
                    {
                        destPath = Path.Combine(themesDir, norm.Substring("themes/".Length).Replace('/', '\\'));
                        themeCount++;
                    }
                    if (destPath == null) continue;

                    Directory.CreateDirectory(Path.GetDirectoryName(destPath));
                    string tmp = destPath + ".tmp";
                    using (var ins = entry.Open())
                    using (var outs = new FileStream(tmp, FileMode.Create, FileAccess.Write, FileShare.None))
                        ins.CopyTo(outs);
                    ReplaceFileWithRetry(tmp, destPath);
                    report(15 + (idx * 55 / total));
                }
            }

            if (bridgeBytes == null || string.IsNullOrEmpty(preloadAppend))
                throw new Exception("В архиве отсутствуют файлы Electron-моста");

            string sidecarPath = Path.Combine(addonDir, "orbit-addon.exe");
            if (!string.Equals(ComputeSha256(sidecarPath), Program.ExpectedSidecarSha256, StringComparison.OrdinalIgnoreCase))
                throw new Exception("Ошибка проверки SHA-256 файла orbit-addon.exe");

            string legacyDir = LegacyAddonDir(agyHome);
            if (Directory.Exists(legacyDir))
            {
                try { Directory.Delete(legacyDir, true); } catch { }
            }

            report(75);
            // Backup untouched original app.asar once
            if (!File.Exists(bakPath))
            {
                if (AsarPatcher.IsAlreadyPatched(asarPath))
                    log("Предупреждение: app.asar уже пропатчен, а app.asar.bak отсутствует — патчу поверх.");
                else
                {
                    log("Создаю резервную копию app.asar.bak...");
                    File.Copy(asarPath, bakPath, false);
                }
            }
            else if (!AsarPatcher.IsAlreadyPatched(asarPath))
            {
                // Official Antigravity was updated to a newer version -> refresh backup!
                log("Обнаружено обновление официального Antigravity — обновляю app.asar.bak...");
                File.Copy(asarPath, bakPath, true);
            }

            string patchSource = File.Exists(bakPath) ? bakPath : asarPath;
            report(85);
            log("Патчу resources\\app.asar (подключаю Orbit Rust Sidecar + RU/EN UI)...");
            AsarPatcher.PatchAsar(patchSource, asarPath, bridgeBytes, preloadAppend);

            report(100);
            log("Установлено файлов сайдкара: " + addonCount + ", тем/обоев: " + themeCount + ".");
            log("Готово! Запускай обычный Antigravity — Orbit Addon & Music активен.");
        }

        public static void Uninstall(string agyDir, string agyHome, bool purgeData, Action<string> log)
        {
            StopElectronAndSidecar(agyDir, log);
            string asarPath = Path.Combine(agyDir, "resources", "app.asar");
            string bakPath = Path.Combine(agyDir, "resources", "app.asar.bak");

            if (File.Exists(bakPath))
            {
                log("Восстанавливаю оригинальный resources\\app.asar из app.asar.bak...");
                string tmp = asarPath + ".restore.tmp";
                File.Copy(bakPath, tmp, true);
                ReplaceFileWithRetry(tmp, asarPath);
                DeleteFileWithRetry(bakPath);
                log("Оригинальный Electron Antigravity восстановлен.");
            }
            else
            {
                log("Резервная копия app.asar.bak не найдена (возможно, аддон уже удалён).");
            }

            if (purgeData)
            {
                string addonDir = AddonDir(agyHome);
                if (Directory.Exists(addonDir))
                {
                    for (int i = 0; i < 15; i++)
                    {
                        try { Directory.Delete(addonDir, true); break; }
                        catch (IOException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
                        catch (UnauthorizedAccessException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
                    }
                    log("Удалена папка сайдкара: " + addonDir);
                }
            }
            log("Удаление завершено.");
        }
    }

    internal sealed class ElectronSetupForm : Form
    {
        private readonly TextBox _dirBox;
        private readonly Button _browseBtn;
        private readonly Label _statusLabel;
        private readonly CheckBox _chkPurge;
        private readonly ProgressBar _progress;
        private readonly TextBox _logBox;
        private readonly Button _installBtn;
        private readonly Button _uninstallBtn;
        private bool _busy;

        public ElectronSetupForm()
        {
            Text = Program.AddonName + " v" + Program.AddonVersion;
            ClientSize = new Size(570, 445);
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Color.FromArgb(15, 17, 23);
            ForeColor = Color.FromArgb(238, 240, 246);
            Font = new Font("Segoe UI", 9.5f);

            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

            Controls.Add(new Label
            {
                Text = "Orbit Addon & Music — Electron v" + Program.AddonVersion,
                Font = new Font("Segoe UI Semibold", 13.5f),
                ForeColor = Color.White,
                AutoSize = true,
                Location = new Point(22, 16)
            });

            Controls.Add(new Label
            {
                Text = "Живой патчер официального Antigravity (бэкап app.asar.bak + чистый Rust-сайдкар)",
                ForeColor = Color.FromArgb(156, 163, 175),
                AutoSize = true,
                Location = new Point(23, 46)
            });

            _statusLabel = new Label
            {
                AutoSize = true,
                Location = new Point(23, 72)
            };
            Controls.Add(_statusLabel);

            Controls.Add(new Label
            {
                Text = "Папка официального Electron Antigravity:",
                ForeColor = Color.FromArgb(209, 213, 219),
                AutoSize = true,
                Location = new Point(23, 102)
            });

            _dirBox = new TextBox
            {
                Text = ElectronCore.FindOfficialAntigravityDir(),
                Location = new Point(23, 124),
                Size = new Size(432, 26),
                BackColor = Color.FromArgb(27, 29, 36),
                ForeColor = Color.White,
                BorderStyle = BorderStyle.FixedSingle
            };
            _dirBox.TextChanged += (s, e) => RefreshStatus();
            Controls.Add(_dirBox);

            _browseBtn = new Button
            {
                Text = "Обзор...",
                Location = new Point(463, 123),
                Size = new Size(84, 27),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(38, 41, 52),
                ForeColor = Color.White
            };
            _browseBtn.FlatAppearance.BorderColor = Color.FromArgb(63, 68, 84);
            _browseBtn.Click += (s, e) =>
            {
                using (var dlg = new FolderBrowserDialog())
                {
                    dlg.SelectedPath = _dirBox.Text;
                    dlg.Description = "Выберите папку с Antigravity.exe";
                    if (dlg.ShowDialog(this) == DialogResult.OK)
                        _dirBox.Text = dlg.SelectedPath;
                }
            };
            Controls.Add(_browseBtn);

            _chkPurge = new CheckBox
            {
                Text = "При удалении также удалить папку сайдкара rust-addons\\orbit",
                Checked = false,
                AutoSize = true,
                Location = new Point(24, 160),
                ForeColor = Color.FromArgb(203, 213, 225)
            };
            Controls.Add(_chkPurge);

            _progress = new ProgressBar
            {
                Location = new Point(23, 192),
                Size = new Size(524, 14),
                Minimum = 0,
                Maximum = 100
            };
            Controls.Add(_progress);

            _logBox = new TextBox
            {
                Location = new Point(23, 216),
                Size = new Size(524, 162),
                Multiline = true,
                ReadOnly = true,
                ScrollBars = ScrollBars.Vertical,
                BackColor = Color.FromArgb(10, 12, 16),
                ForeColor = Color.FromArgb(196, 205, 220),
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 8.5f)
            };
            Controls.Add(_logBox);

            _installBtn = new Button
            {
                Text = "Установить на Electron",
                Location = new Point(23, 392),
                Size = new Size(340, 36),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(124, 58, 237),
                ForeColor = Color.White,
                Font = new Font("Segoe UI Semibold", 10f)
            };
            _installBtn.FlatAppearance.BorderSize = 0;
            _installBtn.Click += async (s, e) => await OnInstall();
            Controls.Add(_installBtn);

            _uninstallBtn = new Button
            {
                Text = "Удалить (откатить)",
                Location = new Point(373, 392),
                Size = new Size(174, 36),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(45, 48, 60),
                ForeColor = Color.FromArgb(248, 113, 113),
                Font = new Font("Segoe UI Semibold", 9.5f)
            };
            _uninstallBtn.FlatAppearance.BorderColor = Color.FromArgb(75, 80, 96);
            _uninstallBtn.Click += async (s, e) => await OnUninstall();
            Controls.Add(_uninstallBtn);

            RefreshStatus();
            AppendLog("Готов к установке Orbit Addon & Music на обычный Electron Antigravity (2.39.0+).");
        }

        private void AppendLog(string s)
        {
            if (InvokeRequired) { BeginInvoke(new Action<string>(AppendLog), s); return; }
            _logBox.AppendText(s + Environment.NewLine);
        }

        private void SetProgress(int v)
        {
            if (InvokeRequired) { BeginInvoke(new Action<int>(SetProgress), v); return; }
            _progress.Value = Math.Max(0, Math.Min(100, v));
        }

        private void RefreshStatus()
        {
            if (_busy)
            {
                _installBtn.Enabled = false;
                _uninstallBtn.Enabled = false;
                _dirBox.Enabled = false;
                _browseBtn.Enabled = false;
                return;
            }
            string dir = _dirBox.Text.Trim();
            bool hasAsar = !string.IsNullOrEmpty(dir) && File.Exists(Path.Combine(dir, "resources", "app.asar"));
            bool patched = hasAsar && ElectronCore.IsElectronPatched(dir);
            bool hasBak = hasAsar && File.Exists(Path.Combine(dir, "resources", "app.asar.bak"));

            if (!hasAsar)
            {
                _statusLabel.Text = "Официальный Antigravity не найден в указанной папке";
                _statusLabel.ForeColor = Color.FromArgb(248, 113, 113);
            }
            else if (patched)
            {
                _statusLabel.Text = "Статус: Orbit установлен на Electron (app.asar пропатчен, бэкап " + (hasBak ? "есть" : "нет") + ")";
                _statusLabel.ForeColor = Color.FromArgb(74, 222, 128);
            }
            else
            {
                _statusLabel.Text = "Статус: найден чистый официальный Electron Antigravity (готов к патчу)";
                _statusLabel.ForeColor = Color.FromArgb(96, 165, 250);
            }

            _installBtn.Text = patched ? "Обновить Orbit на Electron" : "Установить на Electron";
            _installBtn.Enabled = hasAsar;
            _uninstallBtn.Enabled = hasBak;
            _dirBox.Enabled = true;
            _browseBtn.Enabled = true;
        }

        private async Task OnInstall()
        {
            _busy = true;
            RefreshStatus();
            SetProgress(0);
            _logBox.Clear();
            string dir = _dirBox.Text.Trim();
            try
            {
                await Task.Run(() => ElectronCore.Install(dir, ElectronCore.DefaultAgyHome(), AppendLog, SetProgress));
                MessageBox.Show(
                    "Orbit Addon установлен на обычный Electron Antigravity!\n\nЗапусти Antigravity — откроется с 38 темами, RU/EN, Orbit Music и чистым Rust-сайдкаром.",
                    Program.AddonName,
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                AppendLog("ОШИБКА: " + ex.Message);
                MessageBox.Show("Ошибка установки:\n" + ex.Message, Program.AddonName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                _busy = false;
                RefreshStatus();
            }
        }

        private async Task OnUninstall()
        {
            var ask = MessageBox.Show(
                "Удалить Orbit из обычного Electron Antigravity и восстановить оригинальный app.asar?",
                Program.AddonName,
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question);
            if (ask != DialogResult.Yes) return;

            _busy = true;
            RefreshStatus();
            _logBox.Clear();
            string dir = _dirBox.Text.Trim();
            bool purge = _chkPurge.Checked;
            try
            {
                await Task.Run(() => ElectronCore.Uninstall(dir, ElectronCore.DefaultAgyHome(), purge, AppendLog));
                MessageBox.Show("Оригинальный Electron Antigravity восстановлен.", Program.AddonName, MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                AppendLog("ОШИБКА: " + ex.Message);
                MessageBox.Show("Ошибка удаления:\n" + ex.Message, Program.AddonName, MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
            finally
            {
                _busy = false;
                RefreshStatus();
            }
        }
    }
}
