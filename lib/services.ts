export interface Service {
  name: string
  description: string
  url: string
  status?: "up" | "down" | null
  lanOnly?: boolean
}

export const services: Service[] = [
  // Public
  {
    name: "TV",
    description: "Anime, Shows, and Movies",
    url: "https://tv.theneil.zone",
  },
  {
    name: "Requests",
    description: "Where to request media for TV",
    url: "https://requests.theneil.zone",
  },
  {
    name: "Books",
    description: "Novels, Manga, and other books",
    url: "https://books.theneil.zone",
  },
  {
    name: "Immich",
    description: "Personal image and video gallery cloud",
    url: "https://immich.theneil.zone",
  },
  {
    name: "Search",
    description: "Search engine proxy",
    url: "https://search.theneil.zone",
  },
  {
    name: "Files",
    description: "File sharing and uploads",
    url: "https://files.theneil.zone",
  },

  // Lan only
  {
    name: "Sonarr",
    description: "Anime and shows auto-fetching",
    url: "https://sonarr.theneil.zone",
    lanOnly: true,
  },
  {
    name: "Radarr",
    description: "Movies auto fetching",
    url: "https://radarr.theneil.zone",
    lanOnly: true,
  },
  {
    name: "Bazarr",
    description: "Subtitle fetcher (not currently set up)",
    url: "https://bazarr.theneil.zone",
    lanOnly: true,
  },
  {
    name: "Prowlarr",
    description: "Indexer management",
    url: "https://prowlarr.theneil.zone",
    lanOnly: true,
  },
  {
    name: "Qbittorrent",
    description: "Torrent client for Sonarr and Radarr",
    url: "https://qbittorrent.theneil.zone",
    lanOnly: true,
  },
  {
    name: "NZBGet",
    description: "NZB client for Sonarr and Radarr",
    url: "https://nzbget.theneil.zone",
    lanOnly: true,
  },
  {
    name: "Proxmox Panel",
    description: "Admin panel for the OS that houses all of this",
    url: "https://pve.theneil.zone",
    lanOnly: true,
  },
  {
    name: "iDRAC",
    description: "Dell R730 BMC — direct link (shared LOM, not host-proxiable)",
    url: "https://192.168.1.6",
    lanOnly: true,
  },
  {
    name: "SMB Share",
    description: "2TB file share on the DHSU (smbclient, files app, Finder)",
    url: "smb://192.168.1.16/share",
    lanOnly: true,
  },
  {
    name: "Acer Laptop Home Page",
    description: "The laptop running all my AI stuff",
    url: "http://cachyos-acer-laptop.local/",
    lanOnly: true,
  },
]
