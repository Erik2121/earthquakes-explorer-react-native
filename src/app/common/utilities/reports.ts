import { Earthquake } from "./Types";
import { getData, storeData } from "./localDataStorage";

// Mock backend: reports are saved on the device, starting from these samples
const STORAGE_KEY = "myReportedEarthquakes";

const SAMPLE_REPORTS: Earthquake[] = [
  {
    id: "1",
    title: "Light shaking at night",
    mag: 3.1,
    place: "Vrancea, Romania",
    time: "08/06/2024",
    tsunami: "No risk",
    status: "Felt by a few people",
  },
  {
    id: "2",
    title: "Short, strong shake",
    mag: 4.6,
    place: "Crete, Greece",
    time: "11/06/2024",
    tsunami: "No risk",
    status: "Felt indoors",
  },
  {
    id: "3",
    title: "Barely noticeable",
    mag: 1.8,
    place: "Oradea, Romania",
    time: "14/06/2024",
    tsunami: "No risk",
    status: "Not confirmed",
  },
];

export const getReports = async (): Promise<Earthquake[]> =>
  (await getData(STORAGE_KEY)) ?? SAMPLE_REPORTS;

export const getReport = async (id: string) =>
  (await getReports()).find((report) => report.id === id) ?? null;

export const addReport = async (report: Omit<Earthquake, "id">) => {
  const reports = await getReports();
  await storeData([...reports, { ...report, id: String(Date.now()) }], STORAGE_KEY);
};
