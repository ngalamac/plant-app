export type HealthStatus = "healthy" | "warning" | "sick";

export interface Plant {
  id: string;
  commonName: string;
  scientificName: string;
  alsoKnownAs?: string[];
  cultivars?: string[];
  image: string;
  images?: string[];
  category: "Flowers" | "Vegetables" | "Leaf Plants" | "Succulents" | "Trees";
  tag?: "Superhot" | "Hot" | "New" | "Trending";
  health?: HealthStatus;
  description?: string;
  care?: {
    water: string;
    sunlight: string;
    temperature: string;
    fertilizer: string;
    humidity: string;
  };
  culture?: {
    origin: string;
    family: string;
    toxicity: string;
    bloomTime: string;
  };
}

export interface Collection {
  id: string;
  name: string;
  plantIds: string[];
  coverImages: string[];
  reminderSummary?: string;
}

export interface ReminderTask {
  id: string;
  plantId: string;
  plantName: string;
  plantImage: string;
  type: "Water" | "Fertilize" | "Mist" | "Rotate" | "Prune";
  time: string;
  done: boolean;
}

export interface DiagnoseRecord {
  id: string;
  plantImage: string;
  diseaseName: string;
  date: string;
  severity: "Mild" | "Moderate" | "Severe";
}

export interface Disease {
  id: string;
  name: string;
  plantName: string;
  image: string;
  summary: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  treatments: Treatment[];
}

export interface Treatment {
  id: string;
  title: string;
  description: string;
  icon: "organic" | "chemical" | "cultural";
}

export interface CommunityPost {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  plant: Plant;
  caption: string;
  likes: number;
  comments: number;
  tag?: "Superhot" | "Hot";
}
