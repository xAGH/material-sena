package solucion;

public class ServicioRegistro {

    private RepositorioAprendiz repositorio;
    private Notificador notificador;

    ServicioRegistro(RepositorioAprendiz repositorio, Notificador notificador) {
        this.repositorio = repositorio;
        this.notificador = notificador;
    }

    public void registrar(Aprendiz aprendiz) {
        if (repositorio.existe(aprendiz.getDocumento())) {
            throw new IllegalArgumentException("El aprendiz ya está registrado");
        }
        repositorio.guardar(aprendiz);
        notificador.enviar(aprendiz, "Bienvenido al programa ADSO");
    }
}