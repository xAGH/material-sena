package solucion;

public interface RepositorioAprendiz {

    boolean existe(String documento);

    void guardar(Aprendiz aprendiz);

}
