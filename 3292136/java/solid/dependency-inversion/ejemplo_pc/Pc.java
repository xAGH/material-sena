package ejemplo_pc;

public class Pc {

    CPU cpu;
    Ram ram;
    GPU gpu;

    Pc(CPU cpu, Ram ram, GPU gpu) {
        this.cpu = cpu;
        this.ram = ram;
        this.gpu = gpu;
    }

}
