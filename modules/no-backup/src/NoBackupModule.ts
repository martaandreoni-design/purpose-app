import { NativeModule, requireNativeModule } from 'expo';

declare class NoBackupModule extends NativeModule {
  excludeFolderAsync(path: string): Promise<boolean>;
}

export default requireNativeModule<NoBackupModule>('NoBackup');
