import type { CharResponseDTO } from "../../DTOs/CharResponseDTO";
import { CharComponent } from "../char/CharComponent";

type CharListComponentProps = {
  charListData: CharResponseDTO[];
};

export function CharListComponent({ charListData }: CharListComponentProps) {
  return (
    <div>
      {charListData.map((char) => (
        <CharComponent
          key={char.image}
          charData={char}
        />
      ))}
    </div>
  );
}