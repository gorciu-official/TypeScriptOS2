import { log, MessageType } from "./lib/logger";  

log(MessageType.Log, "main", "Test");
log(MessageType.Warn, "main", "Test");
log(MessageType.Error, "main", "Test");

for (;;);
