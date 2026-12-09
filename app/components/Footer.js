"use client";

import Link from "next/link";
import { CldImage } from "next-cloudinary";
import Image from "next/image";
import { IconButton } from "@mui/material";

import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YelpIcon from "../assets/icons8-yelp.svg";
import ThreadsIcon from "../assets/icons8-threads.svg";
import MailSVG from "../assets/mail.svg";
import PhoneSVG from "../assets/phone.svg";
import EmailSVG from "../assets/email.svg";

export default function Footer() {
  return (
    <footer id="contact" className="">
      <section className="bg-color5 p-2 text-center text-sm text-color4">
        <p>
          <strong className="font-bold">Disclaimer: </strong>B.I.E.
          practitioners are <strong className="font-bold">not </strong>medical
          doctors and do not use medical diagnostic or treatment procedures.
        </p>
      </section>
      <section className="bg-color1 text-white justify-center pb-5">
        <div className="grid grid-flow-row md:grid-flow-col font-light mx-auto max-w-screen-2xl">
          <div className="flex flex-col p-5 pb-0 mx-auto mb-0">
            <Link href="#top">
              <CldImage
                width="300"
                height="300"
                src="https://res.cloudinary.com/dx97fht5v/image/upload/v1727248558/vaw-logo-white_wdct6z.png"
                sizes="100vw"
                alt="vaw logo"
                className=""
              />
            </Link>
            <div className="flex space-x-2 mx-auto">
              <IconButton
                className="h-10"
                href="https://www.instagram.com/valleyallergywellness/"
                target="_blank"
                rel="noreferrer"
                sx={{ color: "white" }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                className="h-10"
                href="https://www.facebook.com/profile.php?id=100091973934108"
                target="_blank"
                rel="noreferrer"
                sx={{ color: "white" }}
              >
                <FacebookIcon />
              </IconButton>
              <a
                href="https://www.yelp.com/biz/valley-allergy-wellness-stockton"
                target="_blank"
                rel="noreferrer"
                className="flex align-baseline px-1.5 rounded-full hover:shadow-inner"
              >
                <Image width={30} src={YelpIcon} alt="yelp logo" />
              </a>
              <a
                href="https://www.threads.net/@valleyallergywellness"
                target="_blank"
                rel="noreferrer"
                className="flex align-baseline px-1.5 rounded-full hover:shadow-inner"
              >
                <Image width={30} src={ThreadsIcon} alt="threads logo" />
              </a>
            </div>
          </div>
          <div className="text-sm mt-10 mx-auto md:ml-0">
            <h3 className="font2 text-lg text-white">
              Valley Allergy + Wellness
            </h3>
            <div className="flex items-start mt-3">
              <Image src={MailSVG} alt="mail logo" />
              <a
                className="pl-3 hover:text-color4 text-xs"
                href="https://maps.app.goo.gl/otoE1X1iBrQAHv9G8"
                target="_blank"
              >
                <p>2291 W March Lane</p>
                <p>Building A, Suite A101</p>
                <p>Stockton, CA 95207</p>
              </a>
            </div>
            <div className="flex items-center h-7">
              <Image src={PhoneSVG} alt="phone logo" />
              <a
                className="pl-3 text-white hover:text-color4 text-xs"
                href="tel:+12097518676"
              >
                &#40;209&#41; 751-8676
              </a>
            </div>
            <div className="flex items-center h-7">
              <Image src={EmailSVG} alt="email logo" />
              <a
                className="pl-3 text-white hover:text-color4 text-xs"
                href="mailto:ValleyAllergyAndWellness@outlook.com"
              >
                ValleyAllergyAndWellness@outlook.com
              </a>
            </div>
          </div>
          <div className="flex flex-col text-sm mt-10 mx-auto md:ml-0">
            <h3 className="font2 text-lg text-white">Appointments</h3>
            <p className="mt-2">Thursdays and Fridays, by appointment only.</p>
            <p className="mt-1">
              Please{" "}
              <a className="underline hover:text-color4" href="tel:+12097518676">call</a>
              {" or "}
              <a className="underline hover:text-color4" href="sms:+12097518676">text</a>
              {" (209) 751-8676 to schedule."}
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}
