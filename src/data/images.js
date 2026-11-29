// Demo images from Wikimedia Commons (free licences). To change one, paste any image URL (e.g. from Google Images) into its slot.
// The layout fixes each image's size, so any photo is cropped to fit. If a link fails, a copper illustration is shown.
const W = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1200`
const A = W('Hair_Cutting_Scissors.jpg'), B = W('Modellierschere.jpg')
import AlexanderImage from "../assets/homePageImages/alexander.png";
import heroFirst from "../assets/homePageImages/Hero1.jpeg";
import heroSecond from "../assets/homePageImages/Hero2.jpeg";
import heroThird from "../assets/homePageImages/Hero3.jpeg";
import product1 from "../assets/homePageImages/Product1.jpeg";
import product2 from "../assets/homePageImages/Product2.jpeg";
import product3 from "../assets/homePageImages/Product3.jpeg";
import product4 from "../assets/homePageImages/Product4.jpeg";
import FourSteelsFourCharacters from "../assets/homePageImages/FourSteelsFourCharacters.jpeg";
import faqImg from "../assets/homePageImages/FAQ.jpeg";
import TrainingAndSupport1 from "../assets/homePageImages/TrainingAndSupport1.jpeg";

export const IMAGES = {
    hero1: heroFirst, hero2: heroSecond, hero3: heroThird, steel: FourSteelsFourCharacters,
    founder: AlexanderImage, training: TrainingAndSupport1, faq: faqImg, p0: product1, p1: product2, p2: product3, p3: product4
}
