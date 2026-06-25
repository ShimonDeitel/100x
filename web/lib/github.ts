export async function triggerBuild(swiftCode: string, appName: string) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void swiftCode
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  void appName
  return {
    status: 'queued',
    message: 'Cloud build coming soon — download the zip and open in Xcode.',
  }
}
