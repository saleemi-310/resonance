// services/spotify.ts

export interface SpotifySignals {
  mainstream: number;
  creativity: number;
  chaos: number;
  discipline: number;
  energy: number;
  topArtists: string[];
  isEmpty: boolean;
}

export async function extractSpotifySignals(
  accessToken: string
): Promise<SpotifySignals | null> {
  try {
    const response = await fetch(
      "https://api.spotify.com/v1/me/top/tracks?time_range=short_term&limit=50",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      console.error("Spotify API error:", response.statusText);
      return null;
    }

    const data = await response.json();
    const tracks = data.items;

    if (!tracks || tracks.length === 0) {
      return {
        mainstream: 50,
        creativity: 50,
        chaos: 50,
        discipline: 50,
        energy: 50,
        topArtists: ["Silence"],
        isEmpty: true,
      };
    }

    let totalPopularity = 0;
    let explicitCount = 0;
    const artists = new Set<string>();
    const topArtistNames: string[] = [];

    tracks.forEach((track: any) => {
      totalPopularity += track.popularity;
      if (track.explicit) explicitCount++;

      (track.artists ?? []).forEach((artist: any) => {
        artists.add(artist.id);

        if (
          topArtistNames.length < 3 &&
          !topArtistNames.includes(artist.name)
        ) {
          topArtistNames.push(artist.name);
        }
      });
    });

    const mainstreamScore = Math.round(
      totalPopularity / tracks.length
    );

    const creativityScore = Math.min(
      Math.round((artists.size / tracks.length) * 100),
      100
    );

    const chaosScore = Math.round(
      (explicitCount / tracks.length) * 100
    );

    const disciplineScore = Math.max(100 - chaosScore, 10);

    return {
      mainstream: mainstreamScore ?? 10,
      creativity: creativityScore ?? 10,
      chaos: chaosScore ?? 10,
      discipline: disciplineScore,
      energy: Math.min(100, creativityScore + (100 - chaosScore)),
      topArtists: topArtistNames,
      isEmpty: false,
    };
  } catch (error) {
    console.error("Failed to extract Spotify signals:", error);
    return null;
  }
}