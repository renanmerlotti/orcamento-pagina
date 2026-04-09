import { useState } from "react";

function FormOrcamento() {
  const [formData, setFormData] = useState({
    quantidade: "",
    metragem: "",
    tipoTelha: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <form className="w-full max-w-2xl space-y-4 rounded-md border border-gray-300 p-4">
      <h2 className="text-xl font-semibold">Dados basicos</h2>

      <div className="space-y-1">
        <label htmlFor="quantidade" className="block font-medium">
          Quantidade de telhas
        </label>
        <input
          id="quantidade"
          name="quantidade"
          type="number"
          min="0"
          value={formData.quantidade}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-400 px-3 py-2"
          placeholder="Ex.: 10"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="metragem" className="block font-medium">
          Metragem total
        </label>
        <input
          id="metragem"
          name="metragem"
          type="number"
          min="0"
          step="0.01"
          value={formData.metragem}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-400 px-3 py-2"
          placeholder="Ex.: 25.5"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="tipoTelha" className="block font-medium">
          Tipo de telha
        </label>
        <select
          id="tipoTelha"
          name="tipoTelha"
          value={formData.tipoTelha}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-400 px-3 py-2"
        >
          <option value="">Selecione</option>
          <option value="simples">Telha Simples</option>
          <option value="sanduiche">Telha Sanduiche</option>
          <option value="translucida">Telha Translucida</option>
        </select>
      </div>
    </form>
  );
}

export default FormOrcamento;
