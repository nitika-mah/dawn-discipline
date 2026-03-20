import { Audio } from 'expo-av';

type SoundscapeType = 'bells' | 'temple' | 'rain' | 'silence';

let ambientSound: Audio.Sound | null = null;
let bellSound: Audio.Sound | null = null;

export const soundscapeService = {
  async playBell(): Promise<void> {
    try {
      if (bellSound) {
        await bellSound.unloadAsync();
      }
      // Bell sound asset — will be added to assets/audio/
      // const { sound } = await Audio.Sound.createAsync(require('../../../assets/audio/bell.mp3'));
      // bellSound = sound;
      // await sound.playAsync();
    } catch {
      // Silent fail — audio is optional enhancement
    }
  },

  async startAmbience(type: SoundscapeType): Promise<void> {
    if (type === 'silence') return;
    try {
      await this.stopAmbience();
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      // Assets will be added later:
      // const assetMap = {
      //   bells: require('../../../assets/audio/himalayan-bells.mp3'),
      //   temple: require('../../../assets/audio/temple-ambience.mp3'),
      //   rain: require('../../../assets/audio/rain.mp3'),
      // };
      // const { sound } = await Audio.Sound.createAsync(assetMap[type], { isLooping: true, volume: 0.4 });
      // ambientSound = sound;
      // await sound.playAsync();
    } catch {
      // Silent fail
    }
  },

  async stopAmbience(): Promise<void> {
    if (ambientSound) {
      await ambientSound.stopAsync();
      await ambientSound.unloadAsync();
      ambientSound = null;
    }
  },

  async cleanup(): Promise<void> {
    await this.stopAmbience();
    if (bellSound) {
      await bellSound.unloadAsync();
      bellSound = null;
    }
  },
};
