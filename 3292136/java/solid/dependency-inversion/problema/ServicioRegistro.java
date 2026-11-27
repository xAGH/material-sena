package problema;

public class ServicioRegistro {
    private final RepositorioMySQL repositorio = new RepositorioMySQL();
    private final NotificadorCorreo notificador = new NotificadorCorreo();

    public void registrar(Aprendiz aprendiz) {
        if (repositorio.existe(aprendiz.getDocumento())) {
            throw new IllegalArgumentException("El aprendiz ya está registrado");
        }
        repositorio.guardar(aprendiz);
        notificador.enviarCorreo(aprendiz.getCorreo(), "Bienvenido al programa ADSO");
    }
}