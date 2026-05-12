import { reactive, signal, watcher } from "signalium";

const pause = (delay: number) =>
  new Promise((resolve) => setTimeout(resolve, delay));

const name = signal("world");
const hello = reactive(() => `hello ${name.value}`);
// const hello = reactive(async () => `hello ${name.value}`);
const w = watcher(hello);
w.addListener(async () => {
  console.log("Value: ", await w.value);
});
// correctly logs: "Value: hello world"

await pause(1000);

console.log("Changing value");
name.value = "developers";
// should log: "Value: hello developers"

await pause(1000);
