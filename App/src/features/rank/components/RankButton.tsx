import { useEffect, useState } from 'react';
import { Modal, Platform, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { HelmetIcon } from '@/shared/components/HelmetIcon';
import { CelebrationOverlay } from '@/shared/components/CelebrationOverlay';
import { useRank } from '../useRank';
import { RANKS } from '../rank';
import { RankModal } from './RankModal';

// Icona minimalista del casc a l'Inici (Pau, 30/11/2026): el color = la categoria.
// Tocar-la obre els teus punts i el sistema. Si has pujat de casc, ho celebra un cop
export function RankButton({ size = 24 }: { size?: number }) {
  const { rank, markSeen } = useRank();
  const [open, setOpen] = useState(false);
  const promotedNow = !!rank && rank.state.level > rank.state.seen;
  // Ascens = core loop (regla 2): vibració d'èxit a més del confeti
  useEffect(() => {
    if (promotedNow && Platform.OS !== 'web') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [promotedNow]);
  if (!rank) return <TouchableOpacity disabled style={{ width: size }} />;
  const r = RANKS[rank.state.level];
  const promoted = rank.state.level > rank.state.seen;

  return (
    <>
      <TouchableOpacity onPress={() => setOpen(true)} hitSlop={10} activeOpacity={0.7}
        accessibilityLabel={`El teu casc: ${r.name}`}>
        <HelmetIcon size={size} color={r.color} />
      </TouchableOpacity>
      <RankModal visible={open} onClose={() => setOpen(false)} rank={rank} />
      {/* En un Modal: dins la fila del hero, l'overlay (absoluteFill) quedava retallat */}
      {promoted && (
        <Modal transparent visible animationType="none" onRequestClose={markSeen}>
        <CelebrationOverlay
          icon={<HelmetIcon size={48} color={r.color} />}
          accent={r.color}
          kicker="NOU CASC"
          title={r.name.toUpperCase()}
          durationMs={3200}
          onDone={markSeen}
        />
        </Modal>
      )}
    </>
  );
}
