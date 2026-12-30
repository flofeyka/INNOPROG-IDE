import { isPlainDirectTask, prepareDirectTask } from "./services/directTaskEntry";
import { prefetchDirectTask } from "./services/initialTask";

// The startup script and React share this module instance, including an ID return.
function prepareEntry() {
  const url = new URL(window.location.href);
  const room = url.searchParams.get("roomId");
  if (room && /[/?#\\]/.test(room)) {
    // Two copies pasted end to end put the second URL inside the room ID.
    // Only recover an exact duplicate, never choose between different rooms.
    const id = room.slice(0, 36);
    const duplicate = ["", "/"].some(path => room === id + "https://ide.innoprog.ru" + path + "?roomId=" + id);
    if (!duplicate || url.searchParams.getAll("roomId").length !== 1 ||
        !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) {
      return Promise.resolve("Некорректная ссылка на комнату — откройте исходное приглашение");
    }
    url.searchParams.set("roomId", id);
    window.history.replaceState(window.history.state, "", url);
  }
  return prepareDirectTask();
}

export const entry = prepareEntry();
void entry?.then(result => {
  if (result === "ready") prefetchDirectTask();
});

// Without the ID redirect flow, api.getTask performs the regular session
// check itself. Keep guest, room, embedded and launch-code URLs untouched.
if (process.env.REACT_APP_INNOPROG_ID !== "1" && isPlainDirectTask()) {
  prefetchDirectTask();
}
