import { useNow } from "../../hooks/useClock";

const istFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** Live India time (HH:MM:SS), ticking once per second. */
function IstTime() {
  const now = useNow();
  return <>{istFormatter.format(now)}</>;
}

export default IstTime;
