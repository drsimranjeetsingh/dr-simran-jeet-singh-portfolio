import clinic from "@/content/clinic.json";
import doctor from "@/content/doctor.json";

/** Phone numbers shown wherever the site lists contact numbers. The clinic's main line comes first. */
export const contactPhones = [
    { number: clinic.phone, display: clinic.phoneDisplay },
    { number: doctor.phone, display: doctor.phoneDisplay },
];
