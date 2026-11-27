package solucion;

public class RepositorioMySQL implements RepositorioAprendiz {

    @Override
    public boolean existe(String documento) {
        return false;
    }

    @Override
    public void guardar(Aprendiz aprendiz) {

    }

}
