import type { Companion } from "../lib/companions.js";
import { giftProgress } from "../lib/rewards.js";
import { BrickCompanionAvatar } from "./BrickCompanionAvatar.js";
import { CompanionGift } from "./CompanionGift.js";

interface Props {
  companion: Companion;
  totalStars: number;
}

/** Mascota + regalos acumulados. Los umbrales y el detalle accesible viven en rewards/AdventurePanel. */
export function SceneHabitat({ companion, totalStars }: Props) {
  const { unlockedCount } = giftProgress(totalStars);

  return (
    <div className="scene-habitat" aria-hidden="true">
      <BrickCompanionAvatar companion={companion} size="lg" />

      {unlockedCount > 0 && (
        <div className="scene-gifts">
          <div className="scene-gifts-row">
            {Array.from({ length: unlockedCount }, (_, i) => (
              <div key={i} className="scene-gift scene-pop">
                <CompanionGift speciesKey={companion.key} />
              </div>
            ))}
          </div>
          <span className="scene-gifts-count">×{unlockedCount}</span>
        </div>
      )}
    </div>
  );
}
