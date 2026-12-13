export type Member = {
  name: string;
  role: string;
  topic?: string;
  photo?: string;
};

const t = (file: string) => `/images/team/${encodeURIComponent(file)}`;

export const principalInvestigator: Member = {
  name: "Dr. Mainak Adhikari",
  role: "Principal Investigator",
  photo: t("dr-mainak-photo.jpg"),
};

export const currentBsms: Member[] = [
  {
    name: "Pushpanjali Bankira",
    role: "BS-MS",
    topic: "Edge AI and lightweight object detection",
    photo: t("puspanjali.png"),
  },
  {
    name: "Mallika Mridha",
    role: "BS-MS",
    topic: "PINNs, spectrum allocation, GNN",
    photo: t("mallika.png"),
  },
];

export const phdStudents: Member[] = [
  {
    name: "Manidipa Kar",
    role: "PhD",
    topic: "AI for supporting integrated sensing and secured communication in 6G assisted edge networks",
    photo: t("mandipa.png"),
  },
  {
    name: "Chanda Nikhil",
    role: "PhD",
    topic: "Networking, IoT, Robotics",
    photo: t("nikhil.jpg"),
  },
  {
    name: "SK MD Hasnat",
    role: "PhD",
    topic: "AI for integration of decentralized federated learning for real-time applications in 6G assisted edge networks",
    photo: t("sk md hasnat.png"),
  },
  {
    name: "Ancy S Sajin",
    role: "PhD",
    topic: "AI for supporting integrated sensing and secured communication in 6G assisted edge networks",
    photo: t("ancy.png"),
  },
  {
    name: "MD Karimulla Haque",
    role: "PhD",
    topic: "Computational Mathematics, Artificial Intelligence, Internet of Things",
    photo: t("karimulla.jpg"),
  },
  {
    name: "Ankit Kumar",
    role: "PhD",
    topic: "Computer Vision, Federated Learning, Edge AI, Cryptography",
    photo: t("anit kumar.png"),
  },
  {
    name: "Anoushka Chatterjee",
    role: "PhD",
    topic: "Deep Learning, Image Segmentation, Space Data Analysis, Edge AI",
    photo: t("Anoushka Chatterjee - Project Student.jpg"),
  },
  {
    name: "Akshay Bose",
    role: "PhD",
    topic: "Decentralized AI, Edge Intelligence, and Distributed Networks",
    photo: t("akshay bose.png"),
  },
  {
    name: "Rohan Kumar Jena",
    role: "PhD",
    topic: "Federated Learning, Edge AI, Distributed Learning",
    photo: t("rohan-kumar-jena.jpg"),
  },
];

export const alumni: Member[] = [
  {
    name: "Neelay",
    role: "BS-MS",
    topic: "Edge AI and Distributed Systems",
    photo: t("neelay.jpg"),
  },
  {
    name: "Rohit",
    role: "BS-MS",
    topic: "Federated Learning and IoT Networks",
    photo: t("rohit.png"),
  },
  {
    name: "Neha Singh",
    role: "PhD",
    topic: "Design Efficient and Robust Federated Learning Models in Decentralized Edge Networks",
    photo: t("neha singh.jpg"),
  },
  {
    name: "Khushbu Doulani",
    role: "PhD",
    topic: "Design Intelligent Machine Learning Algorithms for Disease Prediction in Edge Networks",
    photo: t("Khushbu Doulani.jpg"),
  },
  {
    name: "Gopika Anil",
    role: "BS-MS",
    topic: "Lightweight model development using Quantisation",
    photo: t("Gopika Anil.jpg"),
  },
  {
    name: "Abhishek J Chandran",
    role: "BS-MS",
    topic: "Explainable Artificial Intelligence",
    photo: t("Abhishek J Chandran.png"),
  },
  {
    name: "Farsana",
    role: "BS-MS",
    topic: "Intelligent Edge Orchestration",
    photo: t("Farsana - BSMS.jpg"),
  },
  {
    name: "Swetha Rajeevan",
    role: "BS-MS",
    topic: "Adaptive Early Exit Models",
    photo: t("Swetha Rajeevan - BSMS.jpg"),
  },
  {
    name: "Tandlam Jighnyas Reddy",
    role: "BS-MS",
    topic: "Attention-based Lightweight Models in Deep Learning",
    photo: t("Tandlam Jighnyas Reddy - BSMS.jpg"),
  },
  {
    name: "Upnesh Kumar",
    role: "BS-MS",
    topic: "Autonomous and Intelligent Rover for Smart Agriculture",
    photo: t("Upnesh Kumar - BSMS.jpg"),
  },
  {
    name: "Keerthana A R",
    role: "BS-MS",
    topic: "Analysis of Martian surface satellite images through few-shot learning and semantic segmentation",
    photo: t("Keerthana A R - BSMS.jpg"),
  },
  {
    name: "Faiz Ali",
    role: "Project Student",
    topic: "Robust and Collaborative Fog-aided Federated Learning Framework for Enhanced Resiliency of Real-time Applications",
    photo: t("Faiz Ali - Project Student.jpg"),
  },
  {
    name: "Parvati Viswanathan",
    role: "JRF",
    topic: "Federated Learning Framework for Real-Time Applications",
    photo: t("Parvati Viswanathan - JRF.jpg"),
  },
  {
    name: "Anoushka Chatterjee",
    role: "Project Student",
    topic: "Architectures for Real-Time Edge Applications on Space Platforms",
    photo: t("Anoushka Chatterjee - Project Student.jpg"),
  },
  {
    name: "Abhishek Awkale",
    role: "BS-MS",
    topic: "Real-time object detection for aerial surveillance drones",
    photo: t("Abhishek Awkale - BSMS.jpg"),
  },
];
