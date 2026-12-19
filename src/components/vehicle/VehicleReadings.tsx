import { useId } from "react";
import { FiCpu, FiDatabase, FiSearch, FiSmartphone } from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";
import "./vehicle-readings.css";

type Text = readonly [spanish: string, english: string];
type Reading = {
  label: Text;
  unit?: string | Text;
  detail?: Text;
};

const groups: readonly { id: string; label: Text; readings: readonly Reading[] }[] = [
  {
    id: "driving",
    label: ["Conducción", "Driving"],
    readings: [
      { label: ["Régimen de giro", "Rotational speed"], unit: "rpm" },
      { label: ["Velocidad del vehículo", "Vehicle speed"], unit: "km/h" },
      { label: ["Carga calculada", "Calculated load"], unit: "%",
        detail: ["Valor calculado por la centralita.", "Calculated by the control module."] },
      { label: ["Posición del pedal del acelerador (D)", "Accelerator pedal position (D)"], unit: "%" },
      { label: ["Tiempo desde el arranque", "Time since start"], unit: "s" },
    ],
  },
  {
    id: "temperatures",
    label: ["Temperaturas", "Temperatures"],
    readings: [
      { label: ["Temperatura del refrigerante · sensor A", "Coolant temperature · sensor A"], unit: "°C",
        detail: ["Solo si se admite este sensor.", "Only if this sensor is supported."] },
      { label: ["Temperatura del refrigerante · sensor B", "Coolant temperature · sensor B"], unit: "°C",
        detail: ["Solo si se admite este sensor.", "Only if this sensor is supported."] },
      { label: ["Temperatura del refrigerante · lectura simple", "Coolant temperature · single reading"], unit: "°C",
        detail: ["Alternativa si no se declara la lectura de sensores A y B.", "Fallback if the two-sensor reading is not declared."] },
      { label: ["Temperatura del aceite", "Oil temperature"], unit: "°C" },
      { label: ["Temperatura del aire de admisión", "Intake air temperature"], unit: "°C" },
      { label: ["Temperatura ambiente", "Ambient air temperature"], unit: "°C" },
      { label: ["Temperatura del catalizador (banco 1, sensor 1)", "Catalyst temperature (bank 1, sensor 1)"], unit: "°C" },
    ],
  },
  {
    id: "fuel-air",
    label: ["Aire y combustible", "Air & fuel"],
    readings: [
      { label: ["Caudal de aire de admisión", "Intake air mass flow"], unit: "g/s" },
      { label: ["Caudal másico de combustible · propulsión", "Fuel mass flow · powertrain"], unit: "g/s" },
      { label: ["Caudal másico de combustible · vehículo", "Fuel mass flow · vehicle"], unit: "g/s" },
      { label: ["Consumo instantáneo de combustible", "Instantaneous fuel rate"], unit: "L/h",
        detail: ["Alternativa si no se declara la consulta de los dos caudales másicos.", "Fallback if the query for both mass flow rates is not declared."] },
      { label: ["Presión absoluta del colector de admisión", "Intake manifold absolute pressure"], unit: "kPa" },
      { label: ["Presión barométrica", "Barometric pressure"], unit: "kPa" },
      { label: ["Presión manométrica del raíl de combustible", "Fuel rail gauge pressure"], unit: "kPa" },
      { label: ["Posición de la mariposa", "Throttle position"], unit: "%" },
      { label: ["Corrección a corto plazo (banco 1)", "Short-term fuel trim (bank 1)"], unit: "%" },
      { label: ["Corrección a largo plazo (banco 1)", "Long-term fuel trim (bank 1)"], unit: "%" },
      { label: ["Relación de equivalencia solicitada", "Commanded equivalence ratio"], unit: "λ" },
      { label: ["Estado del sistema de combustible", "Fuel system status"] },
    ],
  },
  {
    id: "electrical",
    label: ["Tensión y encendido", "Voltage & ignition"],
    readings: [
      { label: ["Tensión de alimentación del adaptador", "Adapter supply voltage"], unit: "V",
        detail: ["Medida en el adaptador, no en los bornes de la batería.", "Measured at the adapter, not at the battery terminals."] },
      { label: ["Tensión del módulo de control", "Control module voltage"], unit: "V" },
      { label: ["Avance del encendido", "Ignition timing advance"], unit: "°" },
    ],
  },
  {
    id: "diagnostics",
    label: ["Estado OBD", "OBD status"],
    readings: [
      { label: ["Testigo de avería (MIL), número de códigos y monitores desde el borrado", "Fault indicator (MIL), code count and monitors since clearing"] },
      { label: ["Monitores del ciclo de conducción actual", "Current driving cycle monitors"] },
      { label: ["Códigos de avería almacenados", "Stored fault codes"] },
      { label: ["Códigos de avería pendientes", "Pending fault codes"] },
      { label: ["Códigos de avería permanentes", "Permanent fault codes"] },
      { label: ["Distancia con el testigo encendido", "Distance with fault indicator on"], unit: "km" },
      { label: ["Distancia desde el borrado de códigos", "Distance since codes were cleared"], unit: "km" },
      { label: ["Ciclos de calentamiento desde el borrado", "Warm-up cycles since codes were cleared"], unit: ["ciclos", "cycles"] },
      { label: ["Tiempo con el testigo encendido", "Time with fault indicator on"], unit: "min" },
      { label: ["Tiempo desde el borrado de códigos", "Time since codes were cleared"], unit: "min" },
    ],
  },
  {
    id: "link",
    label: ["Enlace", "Link"],
    readings: [
      { label: ["Identificación del adaptador", "Adapter identification"],
        detail: ["Texto del adaptador; se lee una vez por canal autorizado.", "Adapter text; read once per authorized channel."] },
      { label: ["Mapa de lecturas declaradas (PID)", "Declared readings map (PIDs)"],
        detail: ["Por emisor. Solo se consulta el siguiente rango si el anterior lo declara.", "Per responder. The next range is queried only if the previous one declares it."] },
    ],
  },
];

const steps: readonly {
  icon: typeof FiCpu;
  title: Text;
  technology: Text;
  description: Text;
}[] = [
  {
    icon: FiCpu,
    title: ["Adaptador OBD-II", "OBD-II adapter"],
    technology: ["Bluetooth LE", "Bluetooth LE"],
    description: [
      "Lee los datos del vehículo y los envía al móvil por Bluetooth LE.",
      "Reads vehicle data and sends it to the phone over Bluetooth LE.",
    ],
  },
  {
    icon: FiSmartphone,
    title: ["App Android", "Android app"],
    technology: ["Kotlin y Compose", "Kotlin & Compose"],
    description: [
      "La app registra cada viaje y guarda las lecturas en una base de datos SQLite en el móvil.",
      "The app records each trip and saves the readings in a SQLite database on the phone.",
    ],
  },
  {
    icon: FiDatabase,
    title: ["Histórico en el Mini PC", "Trip archive on the Mini PC"],
    technology: ["Kotlin/JVM · mTLS", "Kotlin/JVM · mTLS"],
    description: [
      "Al volver a la Wi-Fi de casa, la app envía los viajes nuevos al Mini PC. Allí se validan, se añaden al histórico y se recalculan los resúmenes.",
      "When the phone reconnects to home Wi-Fi, the app sends new trips to the Mini PC. It validates them, adds them to the archive and updates the summaries.",
    ],
  },
  {
    icon: FiSearch,
    title: ["Consulta del histórico", "Querying the archive"],
    technology: ["MCP local · solo lectura", "Local MCP · read-only"],
    description: [
      "El servidor MCP se ejecuta en el mismo Mini PC que almacena el histórico. Permite consultar los viajes sin modificar los datos.",
      "The MCP server runs on the same Mini PC that stores the archive. It lets you query trips without changing the data.",
    ],
  },
];

const readingCount = groups.reduce((count, group) => count + group.readings.length, 0);

export default function VehicleReadings() {
  const { language } = useLanguage();
  const id = useId();
  const text = ([spanish, english]: Text) => language === "es" ? spanish : english;

  return (
    <section className="vehicle-readings" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{text(["Cómo se conecta", "How it connects"])}</h3>
      <ol className="vehicle-readings-flow" role="list">
        {steps.map(({ icon: Icon, title, technology, description }, index) => (
          <li key={title[1]}>
            <Icon className="vehicle-readings-icon" aria-hidden="true" />
            <div>
              <h4>{text(title)}</h4>
              <p className="vehicle-readings-tech">{text(technology)}</p>
            </div>
            <span className="vehicle-readings-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <p className="vehicle-readings-step">{text(description)}</p>
          </li>
        ))}
      </ol>

      <details className="vehicle-readings-catalog">
        <summary>
          <span>
            {text(["Qué se puede leer por OBD-II", "What can be read over OBD-II"])}
            {" · "}
            <span className="vehicle-readings-meta">{text([`${readingCount} fichas`, `${readingCount} entries`])}</span>
          </span>
        </summary>
        <div className="vehicle-readings-catalog-body">
          <p>{text([
            "La disponibilidad de cada lectura depende de la centralita.",
            "Availability of each reading depends on the control module.",
          ])}</p>
          <div className="vehicle-readings-groups">
            {groups.map(({ id: groupId, label, readings }) => (
              <div className="vehicle-readings-group" key={groupId}>
                <h4>{text(label)} <span className="vehicle-readings-meta">{readings.length}</span></h4>
                <ul role="list">
                  {readings.map(({ label, unit, detail }) => (
                    <li key={label[1]} className="vehicle-readings-row">
                      <span className="vehicle-readings-name">{text(label)}</span>
                      <span className="vehicle-readings-meta">
                        {typeof unit === "string" ? unit : unit ? text(unit) : text(["Estado / texto", "Status / text"])}
                      </span>
                      {detail && <span className="vehicle-readings-note">{text(detail)}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
