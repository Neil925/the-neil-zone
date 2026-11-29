export interface Service {
  name: string
  description: string
  url: string
  status: "up" | "down" | "unknown"
  lanOnly?: boolean
}

export const services: Service[] = [
  // Public
  {
    name: "TV",
    description: "Anime, Shows, and Movies",
    url: "https://tv.theneil.zone",
    status: "unknown",
  },
  {
    name: "Requests",
    description: "Where to request media for TV",
    url: "https://requests.theneil.zone",
    status: "unknown",
  },
  {
    name: "Books",
    description: "Novels, Manga, and other books",
    url: "https://books.theneil.zone",
    status: "unknown",
  },
  {
    name: "Immich",
    description: "Personal image and video gallery cloud",
    url: "https://immich.theneil.zone",
    status: "unknown",
  },
  {
    name: "Search",
    description: "Search engine proxy",
    url: "https://search.theneil.zone",
    status: "unknown",
  },

  // Lan only
  {
    name: "Sonarr",
    description: "Anime and shows auto-fetching",
    url: "https://sonarr.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "Radarr",
    description: "Movies auto fetching",
    url: "https://radarr.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "Bazarr",
    description: "Subtitle fetcher (not currently set up)",
    url: "https://bazarr.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "Prowlarr",
    description: "Indexer management",
    url: "https://prowlarr.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "Qbittorrent",
    description: "Torrent client for Sonarr and Radarr",
    url: "https://qbittorrent.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "NZBGet",
    description: "NZB client for Sonarr and Radarr",
    url: "https://nzbget.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
  {
    name: "Proxmox Panel",
    description: "Admin panel for the OS that houses all of this",
    url: "https://pve.theneil.zone",
    status: "unknown",
    lanOnly: true,
  },
]
