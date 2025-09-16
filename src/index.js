import { createPublicClient, webSocket } from "viem";
import { chiliz } from "viem/chains";

const publicClient = createPublicClient({
  chain: chiliz,
  transport: webSocket("wss://rpc-ws.chiliz.com/", {}),
});

let disconnectDetected = false;
const unwatchFirst = publicClient.watchBlockNumber({
  onBlockNumber: (num) => {
    console.log("watchBlockNumber first callback received " + num);
    if (disconnectDetected) {
      rewatch();
    } else {
      console.log("Disconnect from the Internet now, then wait.");
    }
  },
  onError: () => {
    console.log(
      "The connection loss was detected. Connect to the Internet now, then wait."
    );
    disconnectDetected = true;
  },
});

function rewatch() {
  console.log("Unwatching");
  unwatchFirst();

  console.log("Watching again");
  publicClient.watchBlockNumber({
    onBlockNumber: (num) => {
      console.log("watchBlockNumber second callback received " + num);
    },
  });
}
