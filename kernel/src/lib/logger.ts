import * as com1 from '../drivers/com1.js';

export enum MessageType {
    Log, Warn, Error
};

enum AnsiColor {
    Reset, Bold, Red, Blue, Yellow  
}

const colorSequences: Record<AnsiColor, string> = {
    [AnsiColor.Reset]: "\x1b[0m",
    [AnsiColor.Bold]: "\x1b[1m",
    [AnsiColor.Red]: "\x1b[91m",
    [AnsiColor.Blue]: "\x1b[96m",
    [AnsiColor.Yellow]: "\x1b[93m",
};

const msgTypeColors: Record<MessageType, AnsiColor> = {
    [MessageType.Error]: AnsiColor.Red,
    [MessageType.Warn]: AnsiColor.Yellow,
    [MessageType.Log]: AnsiColor.Blue
};

export function log(type: MessageType, module: string, msg: string) {
    let type_str: string = "";

    switch (type) {
    case MessageType.Log:
        type_str = "log     "; break;
    case MessageType.Warn:
        type_str = "warning "; break;
    case MessageType.Error:
        type_str = "error   "; break;
    }

    com1.print("[0.000] ");
    com1.print(colorSequences[msgTypeColors[type]]);
    com1.print(colorSequences[AnsiColor.Bold]);
    com1.print(type_str);
    com1.print(colorSequences[AnsiColor.Reset]);
    com1.print("| tsos2-kernel  : ");
    com1.print(module);
    com1.print(": ");
    com1.print(msg);
    com1.print("\n");
}
