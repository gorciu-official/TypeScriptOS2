import * as com1 from './drivers/com1.js';

com1.com1_init();

for (;;)
    com1.com1_print("meow\n");
