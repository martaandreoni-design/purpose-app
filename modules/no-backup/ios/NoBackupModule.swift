import ExpoModulesCore

public class NoBackupModule: Module {
  public func definition() -> ModuleDefinition {
    Name("NoBackup")

    // Marks a folder as "do not back up". It creates the folder if it is missing.
    AsyncFunction("excludeFolderAsync") { (path: String) -> Bool in
      var url = URL(fileURLWithPath: path, isDirectory: true)
      try FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
      var values = URLResourceValues()
      values.isExcludedFromBackup = true
      try url.setResourceValues(values)

      // Read the mark again from the disk, to be sure that it is there.
      let saved = URL(fileURLWithPath: path, isDirectory: true)
      return try saved.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup == true
    }
  }
}
