package trabajador;

public interface Trabajador {

    void trabajar();

    void descansar();

    // void cobrarSalario();

    // void comer();

}

class Alejandro implements Trabajador, Alimentable, Asalariado {

    @Override
    public void trabajar() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'trabajar'");
    }

    @Override
    public void cobrarSalario() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'cobrarSalario'");
    }

    @Override
    public void comer() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'comer'");
    }

    @Override
    public void descansar() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'descansar'");
    }

}

class Robot implements Trabajador {

    @Override
    public void trabajar() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'trabajar'");
    }

    @Override
    public void descansar() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'descansar'");
    }

}