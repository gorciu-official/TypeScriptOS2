declare function __builtin_port_read(port: number): number;
declare function __builtin_port_write(port: number, value: number): void;

export function inb(port: number): number {
    return __builtin_port_read(port);
}

export function outb(port: number, value: number): void {
    __builtin_port_write(port, value);
}
