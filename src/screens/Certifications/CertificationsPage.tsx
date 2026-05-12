import { useMemo, useState } from "react";
import { NavigationBarSection } from "../Portfolio/sections/NavigationBarSection";
import { FooterSection } from "../Portfolio/sections/FooterSection/FooterSection";
import {
  certifications,
  upcomingCertifications,
  mainCertifications,
  CertificationItem,
} from "./data/certificationsData";
import { CertificationDetailPanel } from "./components/CertificationDetailPanel";
import { useI18n } from "../../i18n/I18nProvider";

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export const CertificationsPage = (): JSX.Element => {
  const { t } = useI18n();
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
  const [selectedUpcoming, setSelectedUpcoming] = useState<number | null>(null);
  const [selectedMain, setSelectedMain] = useState<number | null>(null);

  const certRows = useMemo(() => chunkArray(certifications, 6), []);
  const mainRows = useMemo(() => chunkArray(mainCertifications, 6), []);

  const toggleSelection = (current: number | null, id: number) =>
    current === id ? null : id;

  const getSelectedRowIndex = (rows: CertificationItem[][], id: number | null) => {
    if (id === null) return -1;
    return rows.findIndex((row) => row.some((item) => item.id === id));
  };

  return (
    <div className="bg-black w-full min-h-screen relative">
      <NavigationBarSection />

      <section className="w-full py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white text-4xl font-bold text-center mb-12 tracking-tight">
            {t("certificationsPage.title")}
          </h1>

          <div className="mb-24">
            {certRows.map((row, rowIndex) => (
              <div key={`cert-row-${rowIndex}`} className="mb-4">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {row.map((cert) => {
                    const isSelected = selectedCert === cert.id;

                    return (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() =>
                          setSelectedCert(toggleSelection(selectedCert, cert.id))
                        }
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                          isSelected
                            ? "border-[#00ffee] scale-[1.03] shadow-[0_0_22px_rgba(0,255,238,0.25)]"
                            : "border-white/10 hover:border-[#00ffee]/50 hover:scale-[1.02]"
                        }`}
                        style={{ backgroundColor: "#161616" }}
                      >
                        <div
                          className="w-full h-full bg-cover bg-center"
                          style={{ backgroundImage: `url(${cert.image})` }}
                        />
                      </button>
                    );
                  })}
                </div>

                {getSelectedRowIndex(certRows, selectedCert) === rowIndex &&
                  selectedCert !== null && (
                    <div className="mt-4">
                      <CertificationDetailPanel
                        cert={
                          certifications.find((item) => item.id === selectedCert)!
                        }
                      />
                    </div>
                  )}
              </div>
            ))}
          </div>

          <h2 className="text-white text-2xl font-bold text-center mb-3">
            {t("certificationsPage.upcoming")}
          </h2>
          <p className="text-gray-400 text-sm text-center mb-8">
            {t("certificationsPage.upcomingSubtitle")}
          </p>

          <div className="flex justify-center gap-8 flex-wrap mb-4">
            {upcomingCertifications.map((cert) => {
              const isSelected = selectedUpcoming === cert.id;

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    setSelectedUpcoming(
                      toggleSelection(selectedUpcoming, cert.id)
                    )
                  }
                  className={`transition-all duration-300 ${
                    isSelected ? "scale-110" : "hover:scale-105"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center overflow-hidden ${
                      isSelected
                        ? "ring-2 ring-[#00ffee] ring-offset-2 ring-offset-black"
                        : ""
                    }`}
                    style={{
                      width: "82px",
                      height: "82px",
                      borderRadius: cert.type === "circle" ? "999px" : "0",
                      clipPath:
                        cert.type === "hexagon"
                          ? "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
                          : undefined,
                      backgroundColor:
                        cert.type === "circle" ? "white" : "#4F46E5",
                    }}
                  >
                    <div
                      className="bg-cover bg-center"
                      style={{
                        width: cert.type === "circle" ? "82px" : "66px",
                        height: cert.type === "circle" ? "82px" : "66px",
                        backgroundImage: `url(${cert.image})`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {selectedUpcoming !== null ? (
            <div className="max-w-3xl mx-auto mb-24 mt-4">
              <CertificationDetailPanel
                cert={
                  upcomingCertifications.find(
                    (item) => item.id === selectedUpcoming
                  )!
                }
                showCredentialLink={false}
              />
            </div>
          ) : (
            <div className="mb-24" />
          )}

          <h2 className="text-white text-2xl font-bold text-center mb-10">
            Principais Badges
          </h2>

          <div className="mb-4">
            {mainRows.map((row, rowIndex) => (
              <div key={`main-row-${rowIndex}`} className="mb-4">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {row.map((cert) => {
                    const isSelected = selectedMain === cert.id;

                    return (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() =>
                          setSelectedMain(toggleSelection(selectedMain, cert.id))
                        }
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                          isSelected
                            ? "border-[#00ffee] scale-[1.03] shadow-[0_0_22px_rgba(0,255,238,0.25)]"
                            : "border-white/10 hover:border-[#00ffee]/50 hover:scale-[1.02]"
                        }`}
                        style={{ backgroundColor: "#161616" }}
                      >
                        <img
                          src={cert.image}
                          alt={cert.name}
                          className="w-full h-full object-contain p-2"
                        />
                      </button>
                    );
                  })}
                </div>

                {getSelectedRowIndex(mainRows, selectedMain) === rowIndex &&
                  selectedMain !== null && (
                    <div className="mt-4 max-w-3xl mx-auto">
                      <CertificationDetailPanel
                        cert={
                          mainCertifications.find(
                            (item) => item.id === selectedMain
                          )!
                        }
                      />
                    </div>
                  )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};
