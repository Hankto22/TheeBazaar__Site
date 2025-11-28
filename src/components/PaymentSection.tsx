export const PaymentSection = () => {
  return (
    <section className="bg-shell py-16 px-6">
      <div className="mx-auto max-w-lg rounded-3xl bg-blue-600 text-white p-6 shadow-xl">

        <h2 className="text-center text-2xl font-bold mb-4">
          Lipa Na M-PESA (Paybill)
        </h2>

        <div className="space-y-4 text-center">
          <div className="text-lg font-semibold">PAYBILL</div>
          <div className="text-3xl tracking-widest font-black bg-white text-blue-700 py-2 rounded-xl">
            542542
          </div>

          <div className="text-lg font-semibold">ACCOUNT NUMBER</div>
          <div className="text-2xl tracking-widest font-black bg-white text-blue-700 py-2 rounded-xl">
            012551
          </div>

          <div className="text-lg font-semibold">ACCOUNT NAME</div>
          <div className="text-xl font-bold uppercase bg-white text-blue-700 py-2 rounded-xl">
            MARK
          </div>
        </div>

        <p className="mt-6 text-center text-sm opacity-90">
          Payments will be automatically verified after transaction.
        </p>
      </div>
    </section>
  );
};