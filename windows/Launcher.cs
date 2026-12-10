using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Security.Cryptography;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle(Launcher.AppName)]
[assembly: AssemblyProduct(Launcher.AppName)]
[assembly: AssemblyFileVersion("1.2.0.0")]

internal static class Launcher
{
    internal const string AppName = "CyberSec (CyberSecurity)";

    [STAThread]
    private static void Main()
    {
        try
        {
            string edge = FindEdge();
            if (edge == null)
            {
                throw new InvalidOperationException("Microsoft Edge is required to run the game.");
            }

            string data = Environment.GetEnvironmentVariable("CYBERSHIELD_DATA_DIR");
            if (String.IsNullOrWhiteSpace(data))
            {
                data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CyberShield");
            }
            data = Path.GetFullPath(data);
            string content = Path.Combine(data, "Game");
            Directory.CreateDirectory(content);
            using (var mutex = new Mutex(false, "Local\\CyberShieldInstall"))
            {
                try
                {
                    mutex.WaitOne();
                }
                catch (AbandonedMutexException)
                {
                    // The previous launch exited before it wrote the version marker.
                }
                try
                {
                    InstallContent(content);
                }
                finally
                {
                    mutex.ReleaseMutex();
                }
            }

            string url = new Uri(Path.Combine(content, "index.html")).AbsoluteUri;
            string profile = Path.Combine(data, "Browser");
            var start = new ProcessStartInfo
            {
                FileName = edge,
                Arguments = "--app=\"" + url + "\" --user-data-dir=\"" + profile
                    + "\" --no-first-run --no-default-browser-check --window-size=1280,900",
                UseShellExecute = false
            };
            using (Process.Start(start)) { }
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, AppName, MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    private static string FindEdge()
    {
        string[] roots = {
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)
        };
        foreach (string root in roots)
        {
            if (String.IsNullOrEmpty(root)) continue;
            string path = Path.Combine(root, "Microsoft", "Edge", "Application", "msedge.exe");
            if (File.Exists(path)) return path;
        }
        return null;
    }

    private static void InstallContent(string content)
    {
        using (Stream resource = Assembly.GetExecutingAssembly().GetManifestResourceStream("Game.zip"))
        using (var data = new MemoryStream())
        using (var sha = SHA256.Create())
        {
            if (resource == null) throw new InvalidDataException("The game files are missing.");
            resource.CopyTo(data);
            data.Position = 0;
            string digest = Convert.ToBase64String(sha.ComputeHash(data));
            string marker = Path.Combine(content, ".version");
            if (File.Exists(marker) && File.ReadAllText(marker) == digest && File.Exists(Path.Combine(content, "index.html"))) return;

            data.Position = 0;
            string root = content + Path.DirectorySeparatorChar;
            using (var archive = new ZipArchive(data, ZipArchiveMode.Read))
            {
                foreach (var entry in archive.Entries)
                {
                    if (String.IsNullOrEmpty(entry.Name)) continue;
                    string destination = Path.GetFullPath(Path.Combine(content, entry.FullName));
                    if (!destination.StartsWith(root, StringComparison.OrdinalIgnoreCase))
                        throw new InvalidDataException("Invalid path in the game archive.");
                    Directory.CreateDirectory(Path.GetDirectoryName(destination));
                    entry.ExtractToFile(destination, true);
                }
            }
            File.WriteAllText(marker, digest);
        }
    }
}
