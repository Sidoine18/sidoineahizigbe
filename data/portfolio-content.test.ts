import { describe, expect, it } from "vitest";

import { EXPERIENCES } from "@/data/experiences";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { CERTIFICATIONS } from "@/data/timeline";
import { VISUAL_REPORTS } from "@/data/reports";

describe("Contenus documentaires fournis", () => {
  it("publie Abomey 3D avec sa capture et son adresse officielle", () => {
    const project = getProjectBySlug("abomey-3d");

    expect(project?.status).toBe("En ligne");
    expect(project?.externalUrl).toBe("https://abomeytroisd.vercel.app");
    expect(project?.imageUrl).toContain("abomey-3d-apercu.png");
    expect(PROJECTS).toHaveLength(8);
  });

  it("associe les quatre attestations téléversées aux certifications", () => {
    const documentedTitles = CERTIFICATIONS.filter((certification) => certification.document).map(
      (certification) => certification.title,
    );

    expect(documentedTitles).toEqual([
      "Cool Training – Les bases de la réfrigération (R290, R744 et R717)",
      "Marketing des réseaux sociaux",
      "Le marketing d'influence",
      "Certificat d'engagement — Climate Innovation Lab",
    ]);
  });

  it("remplace l'espace réservé de la présentation SkyHarvest par sa photographie", () => {
    const experience = EXPERIENCES.find((item) => item.id === "journee-internationale-jeunesse-pjb");

    expect(experience?.mediaPlaceholder).toBeUndefined();
    expect(experience?.document?.url).toContain("skyharvest-presentation-parlement-jeunesse.jpeg");
  });

  it("conserve les deux visuels fournis de SkyHarvest", () => {
    const project = getProjectBySlug("skyharvest-agritech");
    expect(project?.imageUrl).toContain("skyharvest-dossier.png");
    expect(project?.secondaryImageUrl).toContain("skyharvest-presentation-parlement-jeunesse.jpeg");
  });

  it("partage les quatre certificats avec la documentation visuelle", () => {
    const documents = CERTIFICATIONS.flatMap((cert) => cert.document ? [cert.document.url] : []);
    expect(documents).toHaveLength(4);
    expect(VISUAL_REPORTS.filter((report) => report.category === "Certifications").map((report) => report.imageUrl)).toEqual(documents);
  });
});
