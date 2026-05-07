function Lista({ kilpikonnat }) {
  return (
    <div>
      <h2>Kaikki kilpikonnat</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Numero</th>
            <th>Nimi</th>
            <th>Paino</th>
            <th>Vuosi</th>
            <th>Nopeus</th>
          </tr>
        </thead>
        <tbody>
          {kilpikonnat.map((k) => (
            <tr key={k.numero}>
              <td>{k.numero}</td>
              <td>{k.nimi}</td>
              <td>{k.painoKg}</td>
              <td>{k.syntymavuosi}</td>
              <td>{k.nopeus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Lista;