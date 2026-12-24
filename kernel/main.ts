declare function __builtin_port_read(port: number): number;
declare function __builtin_port_write(port: number, value: number): void;

const COM1: number = 0x3F8;

const DATA: number = COM1 + 0;
const IER: number = COM1 + 1;
const FCR: number = COM1 + 2;
const LCR: number = COM1 + 3;
const MCR: number = COM1 + 4;
const LSR: number = COM1 + 5;

function inb(port: number): number {
    return __builtin_port_read(port);
}

function outb(port: number, value: number): void {
    __builtin_port_write(port, value);
}

function com1_init(): void {
    outb(IER, 0x00);
    outb(LCR, 0x80);
    outb(DATA, 0x01);
    outb(IER, 0x00);
    outb(LCR, 0x03);
    outb(FCR, 0xC7);
    outb(MCR, 0x0B);
}

function com1_ready(): boolean {
    return (inb(LSR) & 0x20) !== 0;
}

function com1_putchar(c: number): void {
    while (!com1_ready()) {
    }

    outb(DATA, c & 0xFF);
}

function com1_print(s: string): void {
    for (let i: number = 0; i < s.length; i++) {
        com1_putchar(s.charCodeAt(i));
    }
}

com1_init();

for (;;)
    com1_print("meow\n");
