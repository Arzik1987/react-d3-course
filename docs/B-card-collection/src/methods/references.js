import { terminologySource } from "../vocabulary";

export const encoderBenchmark = "https://proceedings.neurips.cc/paper_files/paper/2023/file/ac01e21bb14609416760f790dd8966ae-Paper-Datasets_and_Benchmarks.pdf";
export const automlBenchmark = "https://jmlr.org/papers/volume25/22-0493/22-0493.pdf";
export const demsar = "https://jmlr.org/papers/volume7/demsar06a/demsar06a.pdf#page=11";
export const liWangXiao = "https://pmc.ncbi.nlm.nih.gov/articles/PMC6357556/";
export const backend = "https://github.com/Arzik1987/aggregation_methods/blob/8e03194c12de8aea2b18bfe1fadc3c0090a870e2/rank_aggregation";

export const encoderReference = {
  citation: "Matteucci, F., Arzamasov, V., & Böhm, K. (2023). A benchmark of categorical encoders for binary classification. §4 (missing evaluations), §4.5, and §7.2.2, Table 12.",
  url: `${encoderBenchmark}#page=17`,
};

export const terminologyReference = {
  citation: "Matteucci, F., Arzamasov, V., Cribeiro-Ramallo, J., Heyden, M., Ntounas, K., & Böhm, K. (2025). Generalizability of Experimental Studies. arXiv v3, §3.1.",
  url: terminologySource,
};

export const automlReference = {
  citation: "Gijsbers, P., Bueno, M. L. P., Coors, S., LeDell, E., Poirier, S., Thomas, J., Bischl, B., & Vanschoren, J. (2024). AMLB: an AutoML Benchmark. §5.1.3.",
  url: `${automlBenchmark}#page=16`,
};

export const demsarReference = {
  citation: "Demšar, J. (2006). Statistical Comparisons of Classifiers over Multiple Data Sets. §3.2.2.",
  url: demsar,
};

export const liWangXiaoReference = {
  citation: "Li, X., Wang, X., & Xiao, G. (2019). A comparative study of rank aggregation methods for partial and top ranked lists in genomic applications.",
  url: liWangXiao,
};
