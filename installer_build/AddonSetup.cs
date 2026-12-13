using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace OrbitAddonRustSetup
{
    internal static class Program
    {
        internal const string AddonName = "Orbit Addon (Rust)";
        internal const string AddonVersion = "2.40.0";
        internal static readonly byte[] FooterMagic = Encoding.ASCII.GetBytes("ORBITADDON01"); // 12 bytes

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
                    string root = GetArgValue(args, "--root") ?? AddonCore.DefaultAgyHome();
                    try
                    {
                        AddonCore.Install(root, Console.WriteLine, null);
                        Console.WriteLine("ADDON_INSTALL_CLI=OK");
                        return 0;
                    }
                    catch (Exception ex)
                    {
                        Console.Error.WriteLine("ADDON_INSTALL_CLI=FAIL " + ex.Message);
                        return 1;
                    }
                }
                if (HasFlag(args, "--uninstall"))
                {
                    string root = GetArgValue(args, "--root") ?? AddonCore.DefaultAgyHome();
                    bool purge = HasFlag(args, "--purge-data");
                    try
                    {
                        AddonCore.Uninstall(root, purge, Console.WriteLine);
                        Console.WriteLine("ADDON_UNINSTALL_CLI=OK");
                        return 0;
                    }
                    catch (Exception ex)
                    {
                        Console.Error.WriteLine("ADDON_UNINSTALL_CLI=FAIL " + ex.Message);
                        return 1;
                    }
                }
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new AddonSetupForm());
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
                if (!AddonCore.TryReadSfxFooter(selfPath, out offset, out length))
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
                        throw new Exception("sidecar size mismatch: got=" + sc.Length + " expected=" + ExpectedSidecarBytes);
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

    internal static class AddonCore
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

        public static bool IsInstalled(string agyHome)
        {
            string d = AddonDir(agyHome);
            return File.Exists(Path.Combine(d, "addon.json")) && File.Exists(Path.Combine(d, "orbit-addon.exe"));
        }

        public static string FindAntigravityRustExe()
        {
            string[] candidates = new[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "AntigravityRust", "antigravity-rust.exe"),
                @"C:\antigravity-rust\target\release\antigravity-rust.exe"
            };
            foreach (var c in candidates)
                if (File.Exists(c)) return c;
            return null;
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

        private static void StopSidecar(Action<string> log)
        {
            foreach (var name in new[] { "orbit-addon", "qusa-addon" })
            {
                try
                {
                    foreach (var p in Process.GetProcessesByName(name))
                    {
                        try
                        {
                            log("Останавливаю " + name + ".exe (PID " + p.Id + ")...");
                            p.Kill();
                            p.WaitForExit(3000);
                        }
                        catch { }
                    }
                }
                catch { }
            }
        }

        private static string ComputeSha256(string filePath)
        {
            using (var fs = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (var sha = SHA256.Create())
                return BitConverter.ToString(sha.ComputeHash(fs)).Replace("-", "").ToLowerInvariant();
        }

        public static void Install(string agyHome, Action<string> log, Action<int> progress)
        {
            string selfPath = Assembly.GetExecutingAssembly().Location;
            long offset, length;
            if (!TryReadSfxFooter(selfPath, out offset, out length))
                throw new Exception("Встроенный архив аддона не найден.");

            Action<int> report = (pct) => { if (progress != null) progress(pct); };
            report(5);

            StopSidecar(log);

            string addonDir = AddonDir(agyHome);
            string legacyDir = LegacyAddonDir(agyHome);
            string themesDir = ThemesDir(agyHome);
            if (Directory.Exists(legacyDir))
            {
                try
                {
                    DeleteDirectoryWithRetry(legacyDir);
                    log("Удалена устаревшая папка предыдущей версии: " + legacyDir);
                }
                catch { }
            }
            Directory.CreateDirectory(addonDir);
            Directory.CreateDirectory(themesDir);

            log("Папка аддона: " + addonDir);
            log("Папка тем/обоев: " + themesDir);

            int themeCount = 0;
            int addonCount = 0;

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
                    string destPath = null;
                    if (norm.StartsWith("addon/", StringComparison.OrdinalIgnoreCase))
                    {
                        string rel = norm.Substring("addon/".Length).Replace('/', '\\');
                        destPath = Path.Combine(addonDir, rel);
                        addonCount++;
                    }
                    else if (norm.StartsWith("themes/", StringComparison.OrdinalIgnoreCase))
                    {
                        string rel = norm.Substring("themes/".Length).Replace('/', '\\');
                        destPath = Path.Combine(themesDir, rel);
                        themeCount++;
                    }
                    if (destPath == null) continue;

                    Directory.CreateDirectory(Path.GetDirectoryName(destPath));
                    string tmp = destPath + ".tmp";
                    using (var ins = entry.Open())
                    using (var outs = new FileStream(tmp, FileMode.Create, FileAccess.Write, FileShare.None))
                        ins.CopyTo(outs);
                    if (File.Exists(destPath)) DeleteFileWithRetry(destPath);
                    File.Move(tmp, destPath);
                    report(10 + (idx * 80 / total));
                }
            }

            string sidecarPath = Path.Combine(addonDir, "orbit-addon.exe");
            if (!string.Equals(ComputeSha256(sidecarPath), Program.ExpectedSidecarSha256, StringComparison.OrdinalIgnoreCase))
                throw new Exception("Ошибка проверки SHA-256 файла orbit-addon.exe");

            report(100);
            log("Установлено файлов аддона: " + addonCount + ", тем/обоев: " + themeCount);
            log("Готово! Перезапусти Antigravity Rust, чтобы применить Orbit Addon.");
        }

        private static void DeleteFileWithRetry(string path)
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

        private static void DeleteDirectoryWithRetry(string path)
        {
            for (int i = 0; i < 15; i++)
            {
                try
                {
                    if (!Directory.Exists(path)) return;
                    Directory.Delete(path, true);
                    return;
                }
                catch (IOException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
                catch (UnauthorizedAccessException) { if (i == 14) throw; System.Threading.Thread.Sleep(200); }
            }
        }

        public static void Uninstall(string agyHome, bool purgeData, Action<string> log)
        {
            StopSidecar(log);
            string addonDir = AddonDir(agyHome);
            if (Directory.Exists(addonDir))
            {
                DeleteDirectoryWithRetry(addonDir);
                log("Удалена папка аддона: " + addonDir);
            }
            else
            {
                log("Папка аддона уже отсутствует.");
            }

            if (purgeData)
            {
                string cfg = Path.Combine(agyHome, "qusa_config.json");
                if (File.Exists(cfg)) { try { File.Delete(cfg); log("Удалён конфиг: " + cfg); } catch { } }
                string themesDir = ThemesDir(agyHome);
                if (Directory.Exists(themesDir)) { try { Directory.Delete(themesDir, true); log("Удалены темы: " + themesDir); } catch { } }
            }

            log("Аддон полностью удалён. При следующем запуске Antigravity Rust откроется в чистом стоковом виде.");
        }
    }

    internal sealed class AddonSetupForm : Form
    {
        private readonly Label _statusLabel;
        private readonly Label _hostLabel;
        private readonly CheckBox _chkPurgeData;
        private readonly ProgressBar _progress;
        private readonly TextBox _logBox;
        private readonly Button _installBtn;
        private readonly Button _uninstallBtn;
        private bool _busy;

        public AddonSetupForm()
        {
            Text = Program.AddonName + " v" + Program.AddonVersion;
            ClientSize = new Size(560, 410);
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Color.FromArgb(17, 18, 22);
            ForeColor = Color.FromArgb(238, 240, 245);
            Font = new Font("Segoe UI", 9.5f);

            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }

            Controls.Add(new Label
            {
                Text = "Orbit Addon — UI, Темы, Музыка и Питомцы (Rust)",
                Font = new Font("Segoe UI Semibold", 14f),
                ForeColor = Color.White,
                AutoSize = true,
                Location = new Point(22, 18)
            });

            Controls.Add(new Label
            {
                Text = "Отдельный нативный аддон для Antigravity Rust v" + Program.AddonVersion + " (0 зависимостей от Node.js)",
                ForeColor = Color.FromArgb(156, 163, 175),
                AutoSize = true,
                Location = new Point(23, 47)
            });

            _statusLabel = new Label
            {
                AutoSize = true,
                Location = new Point(23, 76),
                Font = new Font("Segoe UI Semibold", 9.5f)
            };
            Controls.Add(_statusLabel);

            _hostLabel = new Label
            {
                AutoSize = true,
                Location = new Point(23, 100),
                ForeColor = Color.FromArgb(156, 163, 175)
            };
            Controls.Add(_hostLabel);

            Controls.Add(new Label
            {
                Text = "Включено: 38 тем/обоев, Dynamic Island + системный мини-плеер, питомцы (включая Codex), Orbit Music + Spotify, мультиаккаунты",
                ForeColor = Color.FromArgb(190, 200, 215),
                Location = new Point(23, 128),
                Size = new Size(514, 34)
            });

            _chkPurgeData = new CheckBox
            {
                Text = "При удалении также стереть конфиг и скачанные обои (qusa_config.json / custom-themes)",
                Checked = false,
                AutoSize = true,
                Location = new Point(24, 168),
                ForeColor = Color.FromArgb(209, 213, 219)
            };
            Controls.Add(_chkPurgeData);

            _progress = new ProgressBar
            {
                Location = new Point(23, 200),
                Size = new Size(514, 14),
                Minimum = 0,
                Maximum = 100
            };
            Controls.Add(_progress);

            _logBox = new TextBox
            {
                Location = new Point(23, 224),
                Size = new Size(514, 120),
                Multiline = true,
                ReadOnly = true,
                ScrollBars = ScrollBars.Vertical,
                BackColor = Color.FromArgb(12, 13, 17),
                ForeColor = Color.FromArgb(190, 200, 215),
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 8.5f)
            };
            Controls.Add(_logBox);

            _installBtn = new Button
            {
                Text = "Установить аддон",
                Location = new Point(23, 358),
                Size = new Size(320, 36),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(37, 99, 235),
                ForeColor = Color.White,
                Font = new Font("Segoe UI Semibold", 10f)
            };
            _installBtn.FlatAppearance.BorderSize = 0;
            _installBtn.Click += async (s, e) => await OnInstall();
            Controls.Add(_installBtn);

            _uninstallBtn = new Button
            {
                Text = "Удалить аддон",
                Location = new Point(353, 358),
                Size = new Size(184, 36),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(45, 48, 59),
                ForeColor = Color.FromArgb(248, 113, 113),
                Font = new Font("Segoe UI Semibold", 9.5f)
            };
            _uninstallBtn.FlatAppearance.BorderColor = Color.FromArgb(75, 80, 96);
            _uninstallBtn.Click += async (s, e) => await OnUninstall();
            Controls.Add(_uninstallBtn);

            RefreshStatus();
            AppendLog("Папка установки аддона: " + AddonCore.AddonDir(AddonCore.DefaultAgyHome()));
        }

        private void AppendLog(string msg)
        {
            if (InvokeRequired) { BeginInvoke(new Action<string>(AppendLog), msg); return; }
            _logBox.AppendText(msg + Environment.NewLine);
        }

        private void SetProgress(int pct)
        {
            if (InvokeRequired) { BeginInvoke(new Action<int>(SetProgress), pct); return; }
            _progress.Value = Math.Max(0, Math.Min(100, pct));
        }

        private void RefreshStatus()
        {
            string home = AddonCore.DefaultAgyHome();
            bool installed = AddonCore.IsInstalled(home);
            _statusLabel.Text = installed
                ? "Статус аддона: УСТАНОВЛЕН (можно обновить или удалить)"
                : "Статус аддона: НЕ УСТАНОВЛЕН (чистый Antigravity Rust)";
            _statusLabel.ForeColor = installed ? Color.FromArgb(74, 222, 128) : Color.FromArgb(251, 191, 36);

            string hostExe = AddonCore.FindAntigravityRustExe();
            _hostLabel.Text = hostExe != null
                ? "Antigravity Rust найден: " + hostExe
                : "Antigravity Rust не найден в стандартной папке (аддон всё равно можно установить заранее)";

            _installBtn.Enabled = !_busy;
            _installBtn.Text = installed ? "Обновить / Переустановить аддон" : "Установить аддон";
            _uninstallBtn.Enabled = !_busy && installed;
        }

        private async Task OnInstall()
        {
            _busy = true;
            _logBox.Clear();
            SetProgress(0);
            RefreshStatus();
            try
            {
                await Task.Run(() => AddonCore.Install(AddonCore.DefaultAgyHome(), AppendLog, SetProgress));
                MessageBox.Show(
                    "Аддон Orbit установлен!\n\nПерезапусти Antigravity Rust, чтобы включить все функции.",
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
            bool purge = _chkPurgeData.Checked;
            var ask = MessageBox.Show(
                "Полностью удалить аддон Orbit из Antigravity Rust?\n\nСам Antigravity Rust и все твои чаты останутся нетронутыми.",
                "Удаление Orbit Addon",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question);
            if (ask != DialogResult.Yes) return;

            _busy = true;
            _logBox.Clear();
            SetProgress(0);
            RefreshStatus();
            try
            {
                await Task.Run(() => AddonCore.Uninstall(AddonCore.DefaultAgyHome(), purge, AppendLog));
                SetProgress(100);
                MessageBox.Show(
                    "Аддон Orbit удалён!\n\nПосле перезапуска откроется чистый Antigravity Rust.",
                    Program.AddonName,
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information);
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
