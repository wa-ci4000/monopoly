import { Overlay } from './Overlay';

/** Kurze Spielregeln (aus der Spielanleitung der Präsentation). */
export function Rules({ onClose }: { onClose: () => void }) {
  return (
    <Overlay label="Spielregeln">
      <h2 className="title-sm">Spielregeln</h2>
      <ul className="rules">
        <li>Jeder Spieler startet mit <strong>3 Leben</strong> am Los.</li>
        <li>Würfeln und entsprechend viele Felder ziehen.</li>
        <li>Ein freies Ort-Feld kannst du <strong>erkaufen</strong>, indem du die Aufgabe des Fragenwürfels löst. Gelingt es nicht, verlierst du 1 Leben.</li>
        <li>Gehört der Ort einem anderen Spieler, zahlst du <strong>Miete</strong>: eine Aufgabe lösen. Falsch oder zu spät heißt 1 Leben an den Besitzer.</li>
        <li>Besitzt jemand alle Orte einer Farbe, müssen Besucher <strong>zwei Fragen</strong> lösen.</li>
        <li>Beim Überqueren von Los erhält man 1 Leben. Das Ereignisfeld bringt Glück oder Pech.</li>
        <li>Die Zeit für jede Aufgabe ist begrenzt. Die Spielzeit läuft oben rechts.</li>
        <li>Gewonnen hat, wer nach Ablauf der Zeit die <strong>meisten Leben</strong> hat.</li>
        <li><strong>Liga:</strong> Jeder gegen jeden. Sieg 3 Punkte, Unentschieden 1, Niederlage 0. Bei Gleichstand entscheidet die Leben-Differenz.</li>
      </ul>
      <button className="btn btn-primary" onClick={onClose}>Verstanden</button>
    </Overlay>
  );
}
