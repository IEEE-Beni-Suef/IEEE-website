import abdelrhmanHafezImg from "~/assets/images/ambassadors/abdelrhman-hafez.webp";
import ahmedElbannaImg from "~/assets/images/ambassadors/ahmed-elbanna.webp";
import aliWasel1Img from "~/assets/images/ambassadors/ali-wasel.webp";
import aliWasel2Img from "~/assets/images/ambassadors/ali-wasel-2.webp";
import amrGamalImg from "~/assets/images/ambassadors/amr-gamal.webp";
import amrHasanImg from "~/assets/images/ambassadors/amr-hasan.webp";
import emanAhmedImg from "~/assets/images/ambassadors/eman-ahmed.webp";
import khaledTahaImg from "~/assets/images/ambassadors/khaled-taha.webp";
import mennaMahmoudImg from "~/assets/images/ambassadors/menna-mahmoud.webp";
import mohamedDahi1Img from "~/assets/images/ambassadors/mohamed-dahi.webp";
import mohamedDahi2Img from "~/assets/images/ambassadors/mohamed-dahi-2.webp";
import mohamedSharafImg from "~/assets/images/ambassadors/mohamed-sharaf.webp";
import rahmaElRamady2Img from "~/assets/images/ambassadors/rahma-el-ramady.webp";
import rahmaMahmoud1Img from "~/assets/images/ambassadors/rahma-mahmoud.webp";
import saharEhabImg from "~/assets/images/ambassadors/sahar-ehab.webp";
import youssefKoriemImg from "~/assets/images/ambassadors/youssef-koriem.webp";

export interface Ambassador {
  id: string;
  name: string;
  place: string;
  image: string;
  role?: string;
  description?: string;
}

export const ambassadors: Ambassador[] = [
  {
    id: "abdelrhman-hafez",
    name: "Abdulrhman Hafez",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: abdelrhmanHafezImg,
  },
  {
    id: "ahmed-m-elbanna",
    name: "Ahmed M. El-Banna",
    place: "Beni-Suef, Egypt Section",
    image: ahmedElbannaImg,
  },
  {
    id: "ali-wasel-1",
    name: "Ali Wasel",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: aliWasel1Img,
  },
  {
    id: "ali-wasel-2",
    name: "Ali Wasel",
    place: "IEEE Region 8 - Humanitarian Technology",
    image: aliWasel2Img,
  },
  {
    id: "amr-gamal",
    name: "Amr Gamal",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: amrGamalImg,
  },
  {
    id: "amr-hasan",
    name: "Amr Hassan",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: amrHasanImg,
  },
  {
    id: "eman-ahmed",
    name: "Eman Ahmed",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: emanAhmedImg,
  },
  {
    id: "khaled-taha",
    name: "Khaled Taha",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: khaledTahaImg,
  },
  {
    id: "menna-mahmoud",
    name: "Menna Mahmoud",
    place: "IEEE Beni-Suef Student Branch - Region 8",
    image: mennaMahmoudImg,
  },
  {
    id: "mohamed-dahi-1",
    name: "Mohamed Dahi",
    place: "International Ambassadors - Beni-Suef",
    image: mohamedDahi1Img,
  },
  {
    id: "mohamed-dahi-2",
    name: "Mohamed Dahi",
    place: "IEEE Region 8 - Humanitarian Technology",
    image: mohamedDahi2Img,
  },
  {
    id: "mohamed-sharaf",
    name: "Mohamed Sharaf",
    place: "Beni-Suef, Egypt Section",
    image: mohamedSharafImg,
  },
  {
    id: "rahma-el-ramady",
    name: "Rahma El-Ramady",
    place: "IEEE Region 8 - Humanitarian Technology",
    image: rahmaElRamady2Img,
  },
  {
    id: "rahma-mahmoud",
    name: "Rahma Mahmoud El-Ramady",
    place: "IEEE Egypt Section - TSYP 14",
    image: rahmaMahmoud1Img,
  },
  {
    id: "sahar-ehab",
    name: "Sahar Ehab",
    place: "Beni-Suef, Egypt Section",
    image: saharEhabImg,
  },
  {
    id: "youssef-koriem",
    name: "Youssef Koriem",
    place: "IEEE Beni-Suef Student Branch",
    image: youssefKoriemImg,
  },
];
