const room = "12345678-1234-4567-89ab-123456789abc";

function openLink(search: string) {
  history.replaceState({}, "", "/" + search);
  jest.resetModules();
  return require("./startDirectTask").entry;
}

afterEach(() => history.replaceState({}, "", "/"));

test.each(["", "/"])("repairs a twice-pasted room link with path '%s' before connecting", path => {
  const link = "https://ide.innoprog.ru" + path + "?roomId=" + room;
  expect(openLink("?roomId=" + room + link + "&lang=py#launchCode=once")).toBeUndefined();
  expect(location.search).toBe("?roomId=" + room + "&lang=py");
  expect(location.hash).toBe("#launchCode=once");
});

test.each([
  room + "https://ide.innoprog.ru/?roomId=12345678-1234-4567-89ab-123456789abd",
  room + "https://ide.innoprog.ru?roomId=12345678-1234-4567-89ab-123456789abd",
  room + "https://ide.innoprog.ru?roomId=" + room + "&roomId=other",
  room + "https://other.invalid/?roomId=" + room,
  "room%2Fname",
])("blocks malformed links before attempting a room connection (%s)", async id => {
  await expect(openLink("?roomId=" + id)).resolves.toMatch(/ссылк/);
});

test.each(["?roomId=room-1", "?roomId=" + room, "?lang=py"])("keeps ordinary entry synchronous (%s)", search => {
  expect(openLink(search)).toBeUndefined();
  expect(location.search).toBe(search);
});
