package metodo_pago;

public interface MetodoPago {
    boolean pagar(double valor);

    boolean reembolsar(double valor);

    void guardarParaFuturasCompras();

    String generarCodigoQR(double valor);
}