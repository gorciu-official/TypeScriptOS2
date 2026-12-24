import * as com1 from './drivers/com1.js';

com1.init();

for (;;)
    com1.print("meow\n");
