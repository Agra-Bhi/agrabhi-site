import React, { useState, useLayoutEffect, useRef } from "react";
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { Link } from "react-router-dom";
import logo from "/blogo.png";
import api from "/api.png";
import map from "/3dslices.png";
import funct from "/acquisitionfunction.png";
import formula from "/formula.png";
import setup from "/fullsetup.png";
import roverfromamazon from "/wavesharerover.png";
import multiplerovers from "/multiplerovers.png";
import newformula from "/newformula.png";
import separate from "/batterylifeseparate.png";
import inequation from "/batterylifeinequation.png";
import june12datahub from "/6-12-datahub.png";
import newfunc from "/newacquisitionfunc.png";
import agrilife from "/agrilife.jpg";
import meetup from "/meetup625.png";
import selfie from "/selfie.png";
import disassembled from "/disassembled.PNG";
import sensoradapter from "/sensoradapter.png";
import roverhole from "/roverhole.png";
import platesensor from "/plate+sensor.png";
import plate from "/plate.png";
import papercutout from "/papercutout.png";
import fulldesign from "/fulldesign.png";
import detached from "/detached.png";
import attached from "/attached.png";
import finisheddesign from "/roverdesign3dprint.jpg";
import longerwires from "/longwires.png";
import printing from "/3dprint.png";
import printed from "/printed.jpg";
import printed2 from "/printed2.jpg";
import printed3 from "/printed3.jpg";
import pi5 from "/pi5.png";
import radios from "/waveshareradios.jpg";
import sparkfunrtk from "/sparkfunrtk.png";
import pygpsclient1 from "/pygpsclient1.png";
import receiverscreenshot from "/laptopreceiverscreenshot.png";
import pirtkpic from "/pi5withrtkboard.png";
import laptopmodule from "/radiomoduleonlaptop.png";
import workshop1 from "/cassshare1.PNG";
import workshop2 from "/cassshare2.PNG";
import workshop3 from "/cassshare3.PNG";
import workshop4 from "/cassshare4.PNG";
import workshop0 from "/landonandnathanatworkshop.PNG";
import roversim1 from "/rover1sim.png";
import roversim2 from "/rover2sim.png";
import hubsim from "/hubsim.png";
import figma1 from "/figma1.png";
import figma2 from "/figma2.png";
import figma3 from "/figma3.png";
import figma4 from "/figma4.png";
import figma5 from "/figma5.png";
import figma6 from "/figma6.png";
import itworked from "/itworked.PNG";
import roarm from "/roarm.jpg";
import tracked from "/ugvtracked.jpg";
import landondatahub1 from "/landondatahub1.png";
import landondatahub2 from "/landondatahub2.png";
import landondatahub3 from "/landondatahub3.png";
import landondatahub4 from "/landondatahub4.png";
import landondatahub5 from "/landondatahub5.png";
import locationchecker from "/locationchecker.png";
import optimalpoint from "/optimalpoint.png";
import twotowers from "/twotowers.png";
import v2tower from "/v2tower.PNG";
import v3printing from "/v3printing.jpeg";
import towerv3rover from "/towerv3rover.PNG";
import sepfarm1 from "/sepfarm1.jpeg"
import boxsecondvisit from "/boxsecondvisit.png"
import supportroddesign1 from "/supportroddesign1.png"

const MONTHS_DATA = [
    {
        name: "May",
        year: "2026",
        content: (
            <div className="space-y-4 mb-8">
              
                <p className="text-slate-400 leading-relaxed">
                    <p className="text-slate-400 leading-relaxed">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 31st, 2026: Finished coding the 3D Ordinary Kriging
                        heatmap. The idea is we take multiple slices at specific
                        depths and then analyze each of those 2d heatmaps
                        individually. Check out the full code on the github!
                    </p>
                    <img
                        src={map}
                        alt="Placeholder 1"
                        className="md:w-[50%] md:h-relative h-full w-relative mb-4 mt-4"
                    />
                    <p className="text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 29th, 2026: GPR is extremely complicated and hard
                        for us to code ourselves. Additionally, our farm field
                        will likely not have proper sprinkler heads, so
                        irrigation proximity becomes difficult to use as a
                        covariate. Satellite data is outdated by weeks (the most
                        recent satellite data we can find online for our field
                        is from May 13th), so it can't be used reliably either.
                        We think the best way to move forward is to switch our
                        model to 3D Ordinary Kriging. There are examples online
                        to help us code it, it doesn't need to worry about other
                        covariates, and we think it will still offer
                        significantly more information on moisture patterns than
                        multispectral imagery to use for irrigation.
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 24th, 2026: Final copy of research plan finished.
                        See it <span> </span>
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://docs.google.com/document/d/1VkqSs9pfrUfAJ6HdsIUOUExkudNJI-WOK1dk6pclt1k/edit?usp=sharing"
                            className="underline hover:text-gray-500 "
                        >
                            here.
                        </a>
                    </p>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 24th, 2026: Pre drilling holes can cause the sensor
                        we are using to give us faulty moisture measurements
                        because of air pockets. We created a design that fixes
                        this issue that could be used on the rovers after they
                        pre-drill a hole into the ground (short video is shown
                        below). The rover would drill a hole, then insert a
                        hollow cylinder tube with a soil sensor and motors
                        inside of it to sample at multiple depths without
                        needing to worry about air pockets affecting results.
                        The video below uses linear actuators to demonstrate our
                        idea.
                    </p>
                    <div className="md:w-[30%] w-[70%] rounded-xl mb-4 overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl transition-all duration-300 hover:border-slate-700/80">
                        <video
                            src="droneidea2.mp4"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 23rd, 2026: Idea to switch the project from a drone
                        to a swarm of five rovers that can communicate with one
                        another. Rovers will be autonomous and will still
                        adaptively sample the field. Each rover would cost
                        approximately $400 for a total cost of $2000. The data
                        and math are still the same, we're just changing the way
                        data is being collected.
                    </p>
                    <p className="text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        May 22nd, 2026: Nathan made an acquisition function for
                        adaptive sampling. Learn more about it<span> </span>
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://docs.google.com/document/d/1o6kB64x-la7LfA9-zpvW1XvdDKNfi7HZQpoSRrUACMo/edit?tab=t.0"
                            className="underline hover:text-gray-500 "
                        >
                            here.
                        </a>
                    </p>
                    <p className="flex items-center gap-3 text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full shrink-0"></span>
                        May 18th, 2026: Rover-Drone Hybrid design idea (scrapped
                        5/23), bought a better soil sensor.
                    </p>
                    <p className="flex items-center gap-3 text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full shrink-0"></span>
                        May 17th, 2026: Two important ideas were thought of
                        today that we may implement in our project:
                    </p>
                    <p className="flex items-center gap-3 text-slate-400 leading-relaxed pl-5 mb-4">
                        Idea #1 (scrapped 5/29): Use Gaussian Process Regression
                        instead of Regression Kriging so we don't have to
                        eyeball the variogram. Uncertainty is also much more
                        adaptable to our data because it optimizes its
                        parameters automatically, while Kriging mostly relies on
                        the fixed sill, nugget, and range.
                    </p>
                    <p className="flex items-center gap-3 text-slate-400 leading-relaxed pl-5 mb-4">
                        Idea #2: Have the drone create a path to sample at
                        points it thinks will contribute the most information to
                        the heatmap model, while also flying the shortest
                        distance to minimize battery usage. This could be
                        achieved by calculating an acquisition function with a
                        travel cost penalty to sample the most optimal areas as
                        it flies through the field.
                    </p>
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    May 11th, 2026: Project research plan and deadlines draft
                    finished.
                </p>
            </div>
        ),
    },
    {
        name: "June",
        year: "2026",
        content: (
            <div className="text-slate-500 pt-1">
                <div className="text-slate-400 leading-relaxed mb-4">
                    <div className="flex items-start mb-2">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mt-[10px] shrink-0"></span>
                        <p>
                            June 28th, 2026: Nathan and Landon met to discuss
                            next steps for the project. The Raspberry Pi has
                            been wiped clean (after saving our previous code to
                            a separate device) to prepare it for controlling the
                            rover. As we make this final version, we will very
                            likely reuse parts of the old code, such as the code
                            Nathan wrote for adaptive sampling.
                        </p>
                    </div>
                    <ul className="list-disc list-inside pl-8 space-y-1">
                        <li>
                            Landon: Will now focus on coding the GPS module on
                            the Raspberry Pi to get RTK corrections from
                            satellites and coding the Pi to control the rover
                            once Nathan gives it back to him. If this doesn't
                            work, Nathan will a buy a more expensive GPS and
                            code it instead.
                        </li>
                        <li>
                            Nathan: Will now focus on getting measurements of
                            the rover, designing the sensor penetration
                            mechanism in CAD, and testing it.
                        </li>
                    </ul>
                </div>

                <img
                    src={disassembled}
                    alt="Picture of disassembled rover"
                    className="md:w-[50%] w-full h-relative"
                />

                <div className="translate-y-3">
                    <p className="text-slate-400 leading-relaxed mb-4">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 26th, 2026: Sensor insertion will be very simple,
                        we will mount a linear actuator in the center of the
                        rover, stick the rover to the ground (likely with augers
                        on the corners that will drill into the ground to keep
                        the rover fixed), and extend the sensor. Air pockets in
                        the soil make measurements inaccurate, so we cannot
                        drill into the ground before insertion. Additionally,
                        design ideas such as the one we thought of on May 24th
                        are extremely hard and complicated to feasibly build.
                    </p>
                    <p className="text-slate-400 leading-relaxed mb-3">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 25th, 2026: The AgraBhi team met with the Row Crops
                        Committee of the Fort Bend County Texas A & M AgriLife
                        extension to discuss ways this project could be
                        implemented on their connected farms, funded by the
                        committee, and supported with their data. We also used
                        this opportunity to test the rover's drivability on a
                        contact's farm fields.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                        {/* Image Figure */}
                        <figure className="flex flex-col flex-1">
                            <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                                <img
                                    src={meetup}
                                    alt="Arduino and Raspberry Pi Setup"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <figcaption className="mt-4 text-sm leading-relaxed">
                                Photo of AgriLife Row Crops Committee meeting
                                with AgraBhi team.
                            </figcaption>
                        </figure>

                        {/* Video Figure */}
                        <figure className="flex flex-col flex-1">
                            <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                                <img
                                    src={selfie}
                                    alt="Arduino and Raspberry Pi Setup"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <figcaption className="mt-4 text-sm leading-relaxed">
                                From left: Adam Crossey, Landon Morrison, Nathan
                                Sharma.
                            </figcaption>
                        </figure>
                    </div>
                    <p className="text-slate-400 leading-relaxed mb-3">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 22nd, 2026: Rover kit was delivered to Landon, and
                        our first farm visit has been scheduled for Thursday
                        with AgriLife.
                    </p>

                    <div className="md:w-[30%] w-[70%] rounded-xl mb-4 overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl transition-all duration-300 hover:border-slate-700/80">
                        <video
                            src="kit.mov"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                    </div>
                    <p className="text-slate-400 leading-relaxed mb-3">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 14th, 2026: We updated the acquisition function to
                        replace the moisture variance of the N closest points
                        with the magnitude of the moisture gradient vector.
                        Essentially, it more clearly tells us the boundaries of
                        the map (the areas where moisture is changing quickly).
                        The moisture variance didn't specifically tell us about
                        a point where moisture was changing quickly, it only
                        told us that there were a lot of differences in moisture
                        between the sampled points. The gradient uses the
                        heatmap's predictions to calculate the exact points
                        where moisture is changing the most. The updated
                        acquisition function is further explained in{" "}
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://docs.google.com/document/d/1o6kB64x-la7LfA9-zpvW1XvdDKNfi7HZQpoSRrUACMo/edit?usp=sharing"
                            className="underline hover:text-gray-500 "
                        >
                            {" "}
                            this{" "}
                        </a>
                        document.
                    </p>
                    <img
                        src={newfunc}
                        alt="Multiple simulated rovers shown on dashboard!"
                        className="md:w-[50%] w-full h-relative mb-3"
                    />
                    <p className="text-slate-400 leading-relaxed mb-3">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 13th, 2026: The alpha weight in the acquisition
                        function and the variogram model can now be adjusted
                        from the dashboard. The alpha weight decides whether to
                        prioritize kriging variance or local moisture variance,
                        and the variogram model is important because we need to
                        make sure it fits the data well so we have an accurate
                        kriging variance to use in our acquisition function. We
                        download logs from the Pi using the dashboard and run
                        the data in our computer program to visually look at the
                        variogram and make sure it fits the experimental
                        variogram well before calculating the optimal points.
                    </p>
                    <p className="text-slate-400 leading-relaxed mb-3">
                        <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                        June 12th, 2026:
                    </p>
                    <img
                        src={newformula}
                        alt="Multiple simulated rovers shown on dashboard!"
                        className="md:w-[50%] w-full h-relative mb-3"
                    />

                    <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-6 text-sm">
                        <li>
                            <span className="font-bold mb-1 mt-1">
                                Acquisition Function:{" "}
                            </span>{" "}
                            The acquisition function (shown above) will not
                            consider battery life in each calculation anymore.
                            Instead, the 5 points will be calculated only using
                            kriging and local moisture variance. Then, once
                            these 5 points are selected, the program will
                            consider battery life costs separately. Rovers will
                            be ordered from least to most battery life, and the
                            ones with the smallest battery lives will be
                            assigned to the closest points. This will reduce the
                            amount of distance each rover has to travel because
                            it always adjusts to find the closest points after
                            the calculations (a visual of this is shown below.)
                            Also, the a and (1-a) weights in the acquisition
                            function formula will dynamically change as we
                            sample the farm field. a will start at a larger
                            value to give less priority to local moisture
                            variance since there haven't been many points
                            measured, so everything is spaced apart and local
                            variance matters less. As more points get sampled, a
                            will gradually decrease until moisture variance is
                            prioritized. This is because local moisture variance
                            loses its meaning if we are too far away from any
                            sampled point.
                        </li>
                        <p className="font-bold mb-5">
                            Maroon = rover's current locations, blue =
                            previously measured points, green = calculated
                            optimal points, line = path of rovers
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                            {/* Image Figure */}
                            <figure className="flex flex-col flex-1">
                                <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                                    <img
                                        src={inequation}
                                        alt="Arduino and Raspberry Pi Setup"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-4 text-sm leading-relaxed text-slate-500">
                                    When battery life penalties are calculated
                                    in the equation and each rover is assigned
                                    to their calculated spot, they can end up
                                    stretching across the field unnecessarily,
                                    which makes the battery life penalty
                                    essentially useless.
                                </figcaption>
                            </figure>

                            <figure className="flex flex-col flex-1">
                                <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                                    <img
                                        src={separate}
                                        alt="Arduino and Raspberry Pi Setup"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <figcaption className="mt-4 text-sm leading-relaxed text-slate-500">
                                    When the optimal points are calculated first
                                    and battery life is considered separately
                                    afterwards, rovers are assigned to the
                                    closest optimal point, reducing the distance
                                    each rover needs to drive.
                                </figcaption>
                            </figure>
                        </div>
                        <li className="mb-5">
                            <span className="font-bold">Dashboard: </span>Fixed
                            the battery life calculation. Before, it was
                            deducting a lot of battery even though the rover
                            would only travel a few meters. The acquisition
                            function was also updated and tested
                            successfully.{" "}
                        </li>
                        <img
                            src={june12datahub}
                            alt="June 12th, 2026 Updated Dashboard"
                            className="md:w-[50%] w-full h-relative"
                        />
                        <li className="mt-5">
                            <span className="font-bold">Heatmap: </span>3D
                            Ordinary Kriging also turned out to be inconvenient
                            and unnecessarily complicated. Because it doesn't
                            have perfect resolution, sometimes we can't slice
                            the map at perfect depths. For example, we end up
                            slicing the map at 4.8 centimeters deep when we
                            wanted to slice is at 5.0 centimeters deep because
                            it doesn't have detailed enough resolution to have
                            data at exactly 5 centimeters. Additionally, if we
                            were to use 3D ordinary kriging, we would have to
                            account for vertical anisotropy, or the fact that
                            moisture changes more quickly vertically than it
                            does horizontally. But this value cannot be directly
                            measured with our rover setup and varies depending
                            on the field, making it hard to use. We will instead
                            create discrete 2D Ordinary Kriging heatmaps at
                            multiple depths.{" "}
                        </li>
                    </ul>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    June 7th, 2026: Dashboard code is making great progess! It
                    essentially calculates the optimal path for the five rovers
                    in our swarm to follow. It looks at where the rovers
                    currently are, finds the areas on the farm that either
                    haven't been measured or have a lot of variability in nearby
                    moisture measurements, and calculates an "optimal" point for
                    each rover to measure at in these areas (this is what our
                    acquisition function calculates, but it only does this for
                    one individual rover.) We then collect data at those
                    "optimal" spots, update the code, and let it calculate the
                    next 5 optimal points for the rovers to take measurements at
                    until we have enough points sampled. This is the last major
                    thing to finish before the farm visit!
                </p>

                <img
                    src={multiplerovers}
                    alt="Multiple simulated rovers shown on dashboard!"
                    className="md:w-[50%] w-full h-relative"
                />

                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px] mt-6"></span>
                    June 6th, 2026: Full setup! Arduino connects to the new soil
                    sensor which connects to the pi to send its data. The
                    acquisition function is also now coded on the raspberry pi
                    and returns this information to the AgraBhi Dashboard. All
                    we need to do now is make it work for multiple rovers,
                    simulate battery life in the code, update the rover's
                    location variable to be where the Pi is in real time, and
                    make a way for us to manually input the charging station's
                    GPS coordinates.
                </p>

                {/* Container to handle horizontal layout on medium screens and larger */}
                <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                    {/* Image Figure */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                            <img
                                src={setup}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            This is the arduino + raspberry pi + GPS antenna +
                            soil sensor setup we will be using to collect data
                            on the farms next week!
                        </figcaption>
                    </figure>

                    {/* Video Figure */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden  bg-slate-900">
                            <video
                                src="datahubvid.mp4"
                                controls
                                muted
                                preload="metadata"
                                className="w-full h-full"
                            >
                                Your browser does not support the video tag.
                            </video>
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            This is a video of our dashboard finding the best
                            point to sample at using our acquisition function
                            process, just like our Python code, only now the
                            calculation is being done on the raspberry pi and
                            can be recalculated every time we log a new point.
                            However, this still only assumes there is a single
                            rover on the field, we still need to code it to work
                            for a swarm of rovers.
                        </figcaption>
                    </figure>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    June 5th, 2026: Landon found a rover kit to use to start
                    building the first prototype. It's around $230 and is very
                    customizable! He also plans to use a LIDAR scanner on the
                    rover.
                </p>
                <img
                    src={roverfromamazon}
                    alt="Placeholder 1"
                    className="md:w-[50%] md:h-relative h-full w-relative mt-4 mb-4"
                />
                <p className="text-slate-400 leading-relaxed">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    June 3rd, 2026: Coded the basic parts of the acquisition
                    function process. The code loops through all points on the
                    field and finds the one with the highest A(x) value. A
                    higher A(x) value means that point will offer the most
                    information, so rovers prefer to go there to take a sample.
                    Some code output is shown below (based on simulated data).
                    Our function in the code assumes every term has a weight of
                    1, we will later run tests to see if it will realistically
                    work in different scenarios on the farm and how we should
                    optimize our weights so it does.
                </p>

                <img
                    src={funct}
                    alt="Placeholder 1"
                    className="md:w-[50%] md:h-relative h-full w-relative mt-4 mb-4"
                />

                <figure>
                    <img
                        src={formula}
                        alt="Placeholder 1"
                        className="md:w-[50%] md:h-relative h-full w-relative mt-4 mb-4"
                    />
                    <figcaption className="mb-4 text-sm">
                        Our acquisition function formula is shown above. The
                        variables and how this will be used in the project are
                        explained{" "}
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://docs.google.com/document/d/1o6kB64x-la7LfA9-zpvW1XvdDKNfi7HZQpoSRrUACMo/edit?usp=sharing"
                            className="underline hover:text-gray-500 "
                        >
                            here.
                        </a>
                    </figcaption>
                </figure>
            </div>
        ),
    },
    {
        name: "July",
        year: "2026",
        content: (
            <div className="text-slate-500 pt-1">
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 24th, 2026: Rover was successfully refunded, a
                    replacement rover has been ordered. Until the new rover
                    arrives, we will focus on our methodology for collecting
                    data on farms.
                </p>

                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 16th, 2026: Short circuited rover was sent for refund
                    and a very positive update from the AgriLife extension.
                </p>

                <p className="text-slate-400 leading-relaxed mb-6 font-bold text-xl">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 10th - 19th: Break period/ Vacation
                </p>
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 10th, 2026: All parts fit together, but the sensor
                    adapter will need to be redesigned to properly hold the
                    sensor. After the break, we will remake the sensor adapter
                    and finally begin testing the design.
                </p>
                <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                    {/* Image Figure 1 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={printed}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Design on rover plate with linear actuator.
                        </figcaption>
                    </figure>

                    {/* Image Figure 2 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={printed2}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Entire printed design with support rods, linear
                            actuator, and sensor adapter.
                        </figcaption>
                    </figure>

                    {/* Image Figure 3 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={printed3}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Image showing printed sensor adapter being too short
                            to hold the sensor's wire in its hole.
                        </figcaption>
                    </figure>
                </div>

                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 8th, 2026: Landon will sand the parts so they fit,
                    measure screw hole dimensions on the rover before we return
                    it, and find a USB GPS module for the Raspberry Pi.
                </p>
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 7th, 2026: Parts were printed but did not fit together
                    perfectly.
                </p>

                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 6th, 2026: Parts are 3d printing and will be finished
                    tomorrow morning.{" "}
                </p>
                <img
                    src={printing}
                    alt="Placeholder 1"
                    className="md:w-[40%] md:h-relative h-full w-relative mt-4 mb-4"
                />
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 5th, 2026: The rover was accidentally short circuited
                    when a phone charger touched the board. We are now ordering
                    a replacement. Also, Nathan made longer wires connecting to
                    the motors, allowing the control board to be placed on top
                    of the rover.
                </p>
                <img
                    src={longerwires}
                    alt="Placeholder 1"
                    className="md:w-[20%] md:h-relative h-full w-relative mt-4 mb-4"
                />
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 4th, 2026: Landon is now looking for a GPS module that
                    can connect to the Raspberry Pi using one of its USB ports
                    rather than its pins since we need to use the pins to
                    connect the Pi to the rover's control board.
                </p>
                <p className="text-slate-400 leading-relaxed mb-6">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 3rd, 2026: Nathan finished the CAD design, and it is
                    now ready for Landon to 3d print for initial testing. Access
                    our STL files{" "}
                    <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://drive.google.com/drive/folders/1GOk8_7-nP1topS2CLsfFXReJcwiVUp4u?usp=sharing"
                        className="underline hover:text-gray-500 "
                    >
                        here.
                    </a>
                </p>
                <img
                    src={finisheddesign}
                    alt="Placeholder 1"
                    className="md:w-[20%] md:h-relative h-full w-relative mt-4 mb-4"
                />

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    July 1st, 2026: First rough CAD design of sensor insertion
                    mechanism. Nathan also made a paper cutout of the plate that
                    will screw onto the rover to check its dimensions which
                    ended up fitting perfectly! (swipe left to scroll through
                    images)
                </p>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={fulldesign}
                            alt="July progress 1"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={platesensor}
                            alt="July progress 2"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={sensoradapter}
                            alt="July progress 3"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={plate}
                            alt="July progress 4"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={roverhole}
                            alt="July progress 5"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={papercutout}
                            alt="July progress 6"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={detached}
                            alt="July progress 7"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={attached}
                            alt="July progress 8"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: "August",
        year: "2026", 
        content: (
            <div className="text-slate-500 pt-1">
                <p className="text-slate-400 leading-relaxed mb-2">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 31st, 2026:
                </p>
                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-2">
                    1. Nathan finally got an RTK fix after taking the GPS
                    outdoors.
                </ul>
                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-2">
                    2. Nathan finished coding for the September farm visit. The plan
                    is to walk around the field with the Pi and sensor probe and
                    take readings manually for preliminary data. A Raspberry Pi
                    sends sensor and RTK GPS data to our laptop over radio, then
                    our laptop outputs the optimal point to go to (we are
                    simulating the rovers by walking around). A separate file
                    continuously checks the Pi's current location against the
                    target location as we walk around with it in the field (we
                    need to check the Pi's GPS because our phone's GPS is only
                    precise within 1-2 meters; RTK is precise within 1-3
                    centimeters).
                </ul>
                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-2">
                    3. Landon made a full template for the Data Hub (pictures
                    shown below).
                </ul>
                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-2">
                    4. We reprinted a second version of the penetration tower
                    that was taller and had a larger opening for the sensor in
                    the plate. Then, Nathan realized that the rods bent too much and
                    the top mount for the actuator didn't print properly, so
                    he created a new design sent it to Landon to print a third (and hopefully
                    final) version.
                </ul>
                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-2">
                    5. Landon realized his RTK GPS wasn't working properly, so
                    we're now ordering a replacement. Nathan's GPS module still
                    works fine and will be used in the meantime.
                </ul>

                <ul className="text-slate-400 list-disc pl-6 space-y-2 mb-6">
                    (Swipe left to scroll through the images below.)
                </ul>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    {/* Embedded YouTube Video */}
           

                    {/* Image 1 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={optimalpoint}
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Screenshot of the laptop receiving moisture and GPS
                            data from the Pi and calculating the next optimal
                            point to sample at using our acquisition function.
                        </p>
                    </div>

                    {/* Image 2 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={locationchecker}
                                alt="August progress 2"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Screenshot of the laptop receiving data from the Pi
                            continously calculating its distance from the most
                            recently calculated optimal point and its current
                            location (this is a simulation so the distances
                            shown in the image are not actually real)
                        </p>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={v2tower}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Version 2 of the penetration tower
                        </p>
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={twotowers}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Versions 1 and 2 next to each other for comparison
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={v3printing}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Version 3 printing
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={landondatahub1}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Data Hub map (uses a Google Maps API key). This will
                            visually show us where our rovers are as they drive
                            through the field.
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={landondatahub2}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Data Hub dashboard
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={landondatahub3}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Page where we see rover data after uploading them to
                            our laptop
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={landondatahub4}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            RF communication page (receives radio data and
                            displays it here)
                        </p>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={landondatahub5}
                                alt="August progress 3"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Data Hub settings
                        </p>
                    </div>
                </div>

              <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 26th, 2026: Landon created a Figma mock-up for a program to store, display, and communicate with the rovers all in one place. It will be called the “AgraBhi Data Hub”. 
                </p>
                  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    {/* Image Figure 1 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma1}
                                alt="Dashboard"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>

                    {/* Image Figure 2 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma2}
                                alt="Map"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>

                    {/* Image Figure 3 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma3}
                                alt="Data"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>
                  
                    {/* Image Figure 4 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma4}
                                alt="Communication"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>

                    {/* Image Figure 5 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma5}
                                alt="Alerts"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>

                    {/* Image Figure 6 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={figma6}
                                alt="Settings"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </figure>
                </div>
              
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 25th, 2026: Basic radio communication works (Pis
                    transmit their locations to our laptop, the laptop sends
                    back the optimal point calculated from our acquisition
                    function we made back in June). Landon also did extensive
                    research today on how the rover would navigate using an RGB
                    camera.
                </p>
                <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                    {/* Image Figure 1 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={roversim1}
                                alt="Rover 1 simulation"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Rover 1 simulation
                        </figcaption>
                    </figure>

                    {/* Image Figure 2 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={roversim2}
                                alt="Rover 2 simulation"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Rover 2 simulation
                        </figcaption>
                    </figure>
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden">
                            <img
                                src={hubsim}
                                alt="Hub/Laptop simulation"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Hub/laptop simulation
                        </figcaption>
                    </figure>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 21st, 2026: Armcam was created and parts were
                    ordered. We're also switching to a tracked rover.
                </p>
                <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                    {/* Image Figure 1 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={roarm}
                                alt="Robotic arm"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Arm that will hold the camera for inspecting crops.
                        </figcaption>
                    </figure>

                    {/* Image Figure 2 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={tracked}
                                alt="Tracked rover"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Tracked rover. We thought it was much more expensive
                            because we only looked at the Amazon listing of $600
                            (which included a bunch of accessories), but on the
                            official website it's listed for $200 without the
                            accessories, which was close to how much we were
                            paying for the untracked rover. After we found this
                            out, we decided to switch to the tracked version
                            instead.
                        </figcaption>
                    </figure>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 18th, 2026: Landon began coding the rover's functions
                    with the Raspberry Pi.
                </p>
                <img
                    src={itworked}
                    alt="Rover image"
                    className="md:w-[20%] md:h-relative h-full w-relative mb-4 mt-4"
                />
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 16th, 2026: alpha in the acquisition function was
                    updated to 1 - (current sample #)/(total # of samples).{" "}
                </p>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 15th, 2026: We programmed the Raspberry Pi to receive
                    online RTK GPS corrections and transmit its location over
                    the Waveshare radios to send the GPS data to our laptop.
                    This tests how two rovers would send their logged moisture
                    and GPS data to a mother rover, which would use this data to
                    decide where to sample next. The GPS was in RTK float mode
                    instead of RTK fix, likely because the antenna was indoors.
                    See images below (swipe left to scroll).
                </p>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={pygpsclient1}
                            alt="PyGPS client screenshot on Raspberry Pi 5"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={pirtkpic}
                            alt="Picture of the Raspberry Pi and RTK module"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={receiverscreenshot}
                            alt="Screenshot of the GPS data being received from the Pi onto our laptop"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={laptopmodule}
                            alt="Picture of the USB receiver module plugged into our laptop"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 14th, 2026: Went to the CASS-ShaRE project workshop
                    with Dr. Kiju Lee and Jody Taylor at Texas A&M University.
                    We listened to four hours of presentations and spoke with
                    the researchers working in the ART Lab and the CASS-ShaRE
                    joint project about their work and our project. We made many
                    connections while also learning a lot about the research
                    being done today in this field!
                </p>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={workshop0}
                            alt="Landon and Nathan at the workshop learning about rovers being developed in the TAMU A.R.T. Lab"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={workshop1}
                            alt="Workshop 1"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={workshop2}
                            alt="Workshop 2"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={workshop3}
                            alt="Workshop 3"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 aspect-video snap-start rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                        <img
                            src={workshop4}
                            alt="Workshop 4"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 11th, 2026: Last day of our summer! Plans for this
                    month (8/20 - 9/20):
                    <ul className="list-disc list-inside pl-8 space-y-1">
                        <li>
                            Landon: Will prototype the penetration mechanism
                            once the rover arrives and code the Raspberry Pi to
                            control the rover manually. He will also work on the
                            LIDAR sensors and getting the camera set up.
                        </li>
                        <li>
                            Nathan: Will code the RTK GPS and radio
                            communication between the raspberry Pis on the
                            rovers. He will also work with Landon later to make
                            sure the rover can autonomously drive to a specified
                            GPS waypoint on its own.
                        </li>
                    </ul>
                </p>

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 10th, 2026: On a video call with Dr. Pal today, we
                    learned that integration into the model is much simpler than
                    we thought and can be beneficial to him. Dr. Pal also
                    offered to help us if we ever run into issues with our soil
                    sensor (such as calibration) and offered additional project
                    ideas.
                </p>

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 8th, 2026: RTK GPS should be here by Thursday, and we
                    will be going to CASS and ShaRE next Friday.
                </p>

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 7th, 2026: The Raspberry Pi and cooling fan arrived.
                    The SD card and radios should arrive tomorrow, and the RTK
                    GPS should be here by the end of next week. After that,
                    consistent work on the project will finally continue. Also
                    got an update from Dr. Landivar today, who said it may not
                    be worth it to attend the workshops since it will mostly be
                    a meeting for other researchers updating each other on their
                    projects. We're still deciding whether we should go or not.
                </p>
                <img
                    src={pi5}
                    alt="Raspberry Pi 5 and cooling fan"
                    className="md:w-[20%] md:h-relative h-full w-relative mb-4 mt-4"
                />

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 6th, 2026: Bought the RTK GPS, Raspberry Pi + SD
                    card, and radios for communication after finally completing
                    the rover parts list. The new estimated cost per rover is
                    $1070, so we will only have enough funding to build three,
                    instead of five, as previously planned. Also, unlike last
                    year (when we attempted to obtain spotty RTK corrections
                    from a low-cost module), this year's module from SparkFun
                    will be significantly more reliable.  {" "}
                </p>
                <ul className="list-disc list-inside pl-8 space-y-1 mb-6">
                    <p className="font-bold">New budget (per rover):</p>
                    <li>DFRobot soil sensor: $30</li>
                    <li>Arduino mega: $25</li>
                    <li>Raspberry Pi 5 kit: $180</li>

                    <li>Radios: $25</li>

                    <li>SD card: $26</li>

                    <li>RTK: $150</li>

                    <li>Rover kit: $230</li>
                    <li>LIDAR: $70</li>
                    <li>Camera: $40</li>
                    <li>Linear Acuator: $120</li>
                    <li>Control board for linear actuator: $30</li>
                    <li>4G/LTE cellular modem: $140</li>
                    <p>
                        Total cost:{" "}
                        <span className="font-extrabold">~$1070</span>
                    </p>
                </ul>
                <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
                    {/* Image Figure 1 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={radios}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            Waveshare USB LoRa Data Transfer Modules
                        </figcaption>
                    </figure>

                    {/* Image Figure 2 */}
                    <figure className="flex flex-col flex-1">
                        <div className="w-full aspect-video overflow-hidden bg-slate-900">
                            <img
                                src={sparkfunrtk}
                                alt="Arduino and Raspberry Pi Setup"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
                            SparkFun RTK GPS board
                        </figcaption>
                    </figure>
                </div>

                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    August 3rd, 2026: Spoke with Mr. Taylor on integration with
                    AgriLife's models and attending Dr. Lee's CASS
                    (Configurable, Adaptive, Scalable Swarm System for Smart
                    Agriculture) and ShaRE (Shared Robotic Ecosystem for
                    Collaborative Farming) conferences next Friday at TAMU.
                    Replacement rover kit is still on its way.
                </p>
            </div>
        ),
    },
    {
        name: "September",
        year: "2026",
        content: (
            <div className="text-slate-500 pt-1">

    
            <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
    {/* Image Figure 1 */}

    </div>

<p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 26th, 2026: Third farm visit (redo of the last farm visit). We got permission to go to the farm without supervision. This time, data collection was successful. However, after inputting the data into our models, we found no spatial correlation between the data points and the kriging model was not a strong predictor (analyzed the uniform heatmap, where we collected 30 equally spaced out measurements across the field and put them into the Ordinary Kriging model, using LOOCV and by looking at the empirical variogram). We observed that the field was very dry and gravelly because it was just tilled, and the sensor's moisture readings depended on whether we placed it in the piles of topsoil or directly into the ground in the valleys between the piles. Therefore, we believe the problem is likely that tilling complicated the moisture patterns on the field. We are speaking with Mr. Taylor next week to confirm our suspicions and see if the field just needs time for its moisture patterns to settle before we collect data.

</p>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="/926process.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                                 <figcaption className="mt-4 text-sm leading-relaxed">
        Video of data collection process. First, one person would use the phone map to go to the general area of the sample point. Then, the person at the laptop would provide distances from the true point using the RTK GPS. The sample would then be logged (data was sent over the USB radio modules).
        </figcaption>
                    </div>
                    {/* Image 1 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/926screenshot.PNG"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                                     <figcaption className="mt-4 text-sm leading-relaxed">
        Screenshot of map with sample points (created with Google My Maps) 
        </figcaption>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/landonmeasurement.PNG"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                            <figcaption className="mt-4 text-sm leading-relaxed">
        Landon taking readings at a point on the field with the box
        </figcaption>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/fieldtexturetilled.jpg"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        <figcaption className="mt-4 text-sm leading-relaxed">
        Gravelly texture of the field
        </figcaption>
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/badvariogram.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                                     <figcaption className="mt-4 text-sm leading-relaxed">
        This was the variogram we got from collecting moisture data over 30 equally spaced out points on the field. Good variograms should look like a curve that starts steep and levels off (visually similar to a logarithmic curve). Variograms plot the variation in moisture values between a pair of points on the field as the distance between them increases.
        </figcaption>
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/landonfarmpic926.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                                     
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/nathanfarmpic926.jpeg"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                                     
                    </div>
                </div>


               <p className="text-slate-400 leading-relaxed mb-4">
    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
    September 23rd, 2026:
    
    <ul className="list-disc list-inside pl-6 mt-2 space-y-1">
      <li>Landon took 2d scans of the tread frame and recreated it in fusion</li>
      <li>The print came out great, and it everything fit; but some of the holes weren’t aligned 1:1</li>
    </ul>
    <ul className="list-disc list-inside pl-6 mt-1 space-y-1">
      <li>Finished the tread frame recreations, its almost 1:1</li>
      <li>Worked on creating tread links to go onto the new frame</li>
      <li>Expanded the frame to support a longer tread</li>
      <li>The new tread frame prototype fits well, we are having a metal version CNC’d to property test it - in the meantime, he printed out the tread links he made to fit onto the new frame</li>
      <li>The new frame fits and works while on! Now we just need to attach the track links to complete it</li>
      <li>With the new links on, the rover moves perfectly fine, but now with more balance!</li>
    </ul>
  </p>
                      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/treadsoff.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/treadsoff2.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/treaddesignlandon.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/matching.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/matching2.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                </div>

 <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 21st, 2026: Parts to hold everything together were 3d printed and attached to the rover using adhesive stickers. The rover was able to  be controlled by the Raspberry Pi with the USB C to A cable, but it drives in bursts (suddenly jerks forward, then stops, then jerks forward again multiple times very quickly). The next steps are to get it driving more stably and controlled by the RTK GPS (driving to GPS waypoints). </p>
               <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="/roverinitialdrivetest.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                    
                 

       </div>

                 
                </div>
 <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 19th, 2026: Second farm visit of the month. Nathan prepared a box holding the Raspberry Pi, Arduino, SparkFun GPS, and radio module. We walked around the field with this box to collect GPS and moisture data, which was then sent back to the laptop over the radio. However, it was extremely hot, and by mid-afternoon we could only collect 5-10 points. Nathan also didn't prepare a map to tell us exactly where to sample, so we scrapped the visit for next week.
                    </p>
                      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={boxsecondvisit}
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/boxsetup.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/suppliessepvis2.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                </div>
     <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 14th, 2026: Nathan planned out the layout for rover parts and sent designs for holding everything together to Landon for printing.
                    </p>
     <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 4th, 2026: First farm visit of the month. Landon ananlyzed the crops for rover navigation and drivability with the robotic arm. In two weeks, they will visit again so Nathan can begin collecting preliminary moisture data.
                </p>
            <div className="flex flex-col md:flex-row gap-6 items-stretch w-full mb-4">
    {/* Image Figure 1 */}
    <figure className="flex flex-col flex-1">
        <div className="w-full aspect-video overflow-hidden">
            <img
                src={sepfarm1}
                alt="First farm visit picture"
                className="w-full h-full object-contain"
            />
        </div>
    </figure>

    {/* Video Figure 2 */}
    <figure className="flex flex-col flex-1">
        <div className="w-full aspect-video overflow-hidden">
            <video
                src="913vid.MOV"
                controls
                muted
                preload="metadata"
                className="w-full h-full object-contain block"
            >
                Your browser does not support the video tag.
            </video>
        </div>
        <figcaption className="mt-4 text-sm leading-relaxed">
        
        </figcaption>
    </figure>
</div>
            <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 2nd 2026: Robotic arm panorama demo - Landon created a script to test out the robotic arm’s capabilities and mimic taking a panoramic photo, it went really well!
                </p>
           <div className="flex gap-4 mb-4">
                 <div className="min-w-0 flex flex-col">
                        <video
                            src="/ArmDemo.mov"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                    
                 

       </div>

                 
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    September 1st, 2026: Version 3 of the penetration tower was
                    successfully printed and tested. The rover was able to fully
                    push the sensor into dry soil. Our tracked rover and robotic
                    arm for Armcam also arrived today.
                </p>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="penetrationsuccess.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Video of successful penetration over dry soil (no
                            holes were predug).
                        </p>
                    </div>
                    {/* Image 1 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src={towerv3rover}
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="roverv3towervid.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                        <p className="mt-2 text-xs text-slate-400 text-center">
                            Tower v3
                        </p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        name: "October",
        year: "2026",
        content: (

            
            <div className="text-slate-500 pt-1">
        <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   October 31st, 2026: Nathan assembled the soil monitoring parts on the treaded rover and tested penetration with the new design. He realized the sensor adapter needs to be reprinted with smaller sides and the lowered middle rectangle to hold the wire so it can move smoothly through the hole. For the November farm visit, we plan to have the rovers autonomously drive to waypoints, but we will manually control penetration in case the actuator gets stuck. To make everything autonomous later, we will use ultrasonic sensors under the rover to detect whether the actuator is lifting it. If it is, the sensors will signal to the actuator to stop penetrating. (12/1/2026 update: we will use roll and pitch data from the ESP32 instead of ultrasonic sensors). Next steps are designing a cover for all the exposed wires and boards and seeing how it drives with everything assembled (extended treads and penetration tower).


</p>
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10317.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10318.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10319.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/103111.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
               
                </div>
                            <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   October 30th, 2026: Landon successfully extended the rover's treads by designing the frame in Blender and 3D-printing a prototype. The final frame will be printed in carbon fiber (PPA-CF) to make it more rigid for driving.

                He also 3d printed longer treads but they turned out to be rough and less detailed than the actual ones, so he is going to use a resin printer instead.
                   </p>
                          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10313.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10314.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10315.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10311.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/10312.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   October 26th, 2026: A Kriged elevation map wouldn't work either because the field is tilled. Elevation changes too much over small distances. Instead, the Regression Kriging model will use an indicator variable is_mound as the predictor. is_mound will be set to 0 if the rover detects a higher elevation and 1 if it detects a lower elevation. </p>

                 <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   October 24th, 2026: Significant changes to how the pre-planting rover will sample. Moisture varies significantly between mounds and furrows, so our acquisition function wouldn't work because it would calculate an artificially high moisture gradient there. Instead, the rovers will sample perpendicular to the rows and use Kriged RTK elevation data as a covariate in Regression Kriging to predict moisture (we expect a general trend: high elevation correlates with less moisture, low elevation correlates with more moisture). The rovers will sample adaptively by checking whether the difference between their current and previous moisture measurements exceeds the standard deviation of their last four measurements. If it does, the rover will go back and take an additional sample between those points. The rovers will sample at equally spaced points on rows and use the autonomous navigation code to move between rows and return to the starting location. Also, the modified penetration tower design is successfully screwed onto the treaded rover. 
                   </p>
                                               <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                
                    {/* Image 1 */}
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/treadedwithtower2.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                
                </div>
                 <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    October 23rd, 2026: Landon and Nathan shared their work with First Lego League students working with AgriLife. Nathan also redesigned the penetration tower so it will work on the treaded rover. Landon will 3d print all parts tomorrow. Once Landon finishes extending the treads for stability, the moisture rover should be ready for field testing!
                    </p>
                 <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    October 22nd, 2026: <span className="font-bold">Accepted for oral presentation and full paper publication at the 2027 European Conference on Precision Agriculture!</span> Updates from Mr. Taylor: There wil be another meeting on November 10th regarding the Croptwin AI model. We decided we would have a Pi 0 connected to the camera and 3d print a holder for it. Pi 0 should arrive by October 26th. Nathan's treaded rover arrived, he is making refinements to his penetration tower design so it can fit on the new rover. Landon is continuing to work on the cotton models, extending treads, and panoramic movements with the robotic arm. Mr. Taylor also helped us realize that we were measuring moisture in the wrong areas (we were supposed to measure the mounds with the probes, not the valleys).</p>
                 <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    October 13th, 2026:  Nathan will get the SSD and write code for the Pi to take pictures with the ArduCam, stitch them into a 360 panorama, and log GPS coordinates into the metadata. Landon will code a program that stitches these panoramas into a full view of the farm.


 </p>
        <div className="text-slate-400 leading-relaxed mb-4 space-y-3">
  {/* Header with bullet */}
  <div className="flex items-start">
    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mt-2 shrink-0"></span>
    <span className="text-slate-400 leading-relaxed">
      October 12th, 2026: Research plan for in-season rovers:
    </span>
  </div>

  {/* Steps container with left padding for alignment */}
  <div className="pl-5 space-y-2">
    <p>Step 1: Rovers drive through with their cameras, storing images on the SSD.</p>
    
    <p>
      Step 2: The images are stitched together and ran through our
      custom-trained YOLO model with Roboflow. The rover takes pictures after
      driving a fixed distance and will stitch these individual frames together.
    </p>
    
    <p>Step 3: We identify all flagged disease areas and cotton bolls.</p>
    
    <p>
      Step 4: For 100 crops identified in the images taken by the rovers, we go
      into the field and manually count each cotton boll.
    </p>
    
    <div>
      <p className="mb-1">Step 5: For these 100 crops we calculate:</p>
      <ul className="pl-4 space-y-1 text-sm">
        <li>
          Absolute value of residual for every individual crop identified in
          the rover images = |Nactual - Npredicted|, where Npredicted= number of
          predicted cotton bolls by the model and Nactual = number of cotton
          bolls for that crop specifically
        </li>
        <li>MAE = (1/N)*(sum of absolute value of residuals of all crops)</li>
        <li>
          Recall = (correctly flagged disease areas by the yolo
          model)/(total diseased areas that are visible in the camera's view)
        </li>
        <li>
          Precision/true positives = (correctly flagged disease areas by the
          yolo model)/(all flagged areas by the yolo model)
        </li>
      </ul>
    </div>

    <div className="pt-2">
      <p className="text-slate-400 mb-1">
        How in-season rovers operate as a swarm (much simpler):
      </p>
      <p>
        The crop rows are counted ahead of time and divided between the 3
        rovers. For example, if 22 rows are counted, rover 1 samples rows 1-7,
        rover 2 samples rows 8-14, and rover 3 samples rows 15-22.
      </p>
    </div>
  </div>
</div>
                         <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    October 10th, 2026: Second autonomous GPS test! The rover was able to successfully navigate to a waypoint using its gyroscope and RTK GPS regardless of its starting orientation. We decided a compass would not work because it's unreliable on bumpy terrain or when near electronics. Below is a detailed summary of our current approach, along with footage of the successful tests and a video explanation of the process.
                    
 </p>

  <p className="text-slate-400 leading-relaxed mb-4 text-xs">
The rover calculates its initial heading by driving a short distance straight. The GPS coordinates of its start and end positions give the initial heading (heading given two gps coordiantes = (180/π) × atan2( (lon_target − lon_rover) × cos(starting latitude),  lat_target − lat_rover)).

Its current heading/gyro heading is calculated 40 times per second as previous heading + (gyro yaw rate from the esp − bias) × (time since the last reading). bias is the average yaw rate reading when the rover is completely still. The rover does this calibration on startup.

Its target heading is calculated 20 times per second as the direction from its current location to a dummy point, using the same heading formula for 2 GPS coordinates. The dummy point is 1 m ahead of the rover's progress projected onto the planned line. The planned line is the line connecting the rover's location after it finished the short drive for initial heading to the target location. Near the end, the dummy point becomes the target itself.

Every 30 cm of straight driving, the GPS course corrects the heading and the gyro bias to prevent drift. It does this by calculating heading between the GPS coordinate of the rover's location 30 cm ago and its current location and compares it to the average gyro heading. The average gyro heading is calculated by averaging the gyro headings from the start and end of the 30 cm drive. The rover's current heading is corrected by doing heading += 0.3*(GPS course - average gyro heading). It also corrects the rover's gyro bias by doing bias-= 0.1*(GPS course - average gyro heading)/(time since last GPS correction).

The error deciding whether the rover pivots or steers is target heading − current heading. If it’s small (under 45 degrees), the rover steers while driving, correcting track speeds by adding/subtracting an adjustment proportional to the error (with a maximum adjustment of 0.2 m/s). The factor being multiplied with error is called KP_STEER in our code (which is 0.006). If the error is large (above 45 degrees), the rover stops and pivots until its error is below 10 degrees, then goes back to driving and steering.


Note: Aiming directly for the target coordinates instead of the dummy points 20 times per second would also work, but doing this keeps the rover's paths predictable. If the rover got off course, it would just drive from whatever its location is directly to that point, whereas our version keeps it on the planned line.</p>
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth no-scrollbar">
    
    {/* Video Card 1 */}
    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-lg hover:border-slate-700 transition-all duration-300">
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800/50 shadow-inner">
            <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/5lr6hm3ImFY"
                title="October 10th, 2026 successful tests"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
        <div className="mt-3 px-1">

           
        </div>
    </div>

    {/* Video Card 2 */}
    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-lg hover:border-slate-700 transition-all duration-300">
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800/50 shadow-inner">
            <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/yyxXlImVlSQ"
                title="Autonomous navigation explained"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
        <div className="mt-3 px-1">
    
        </div>
    </div>

</div>

   
                   <p className="text-slate-400 leading-relaxed mb-4">
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                    October 4th, 2026: First autonomous GPS test! This assumed the rover was directly in front of its waypoint and drove in a perfectly straight line. This obviously won't be true on the farm field because of its uneven terrain, and the rover needs a way to position itself in front of the point, so we're getting a compass to allow it to adjust its heading. This test showed that the GPS idea is much simpler than we thought. All we need is for the rover to drive in a straight line in the direction of the correct compass heading to get it to the target and use the compass as its driving to check itself and make sure it doesn't drift off course. We'd probably use atan2 (a better version of the arctan function in python that can distinguish between all four quadrants) to calculate the heading, using change in longitude and latitude between the rover's current location and waypoint as the x and y inputs.
  
 </p>
                   <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                
        
                   <div className="w-[48%] aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/UPiyOyrTuow"
                                title="October 4th, 2026 update"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        </div> 
                      
           

                                     
                    </div>
                    
        ),
    },
    {
        name: "November",
        year: "2026",
        content: (
            <div className="text-slate-500 pt-1">

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 30th, 2026: Raspberry Pi cellular internet connection works!
                   </p>
                   </div>


    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 29th, 2026: We decided to instead dry samples using our microwaves to save time (according to the ASTM D4643 standard).
                   </p>
                   </div>

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 27th, 2026: Paper abstract, introduction, and materials & methods finished. All that's left is collecting data and writing the discussion and conclusion.
                   </p>
                   </div>

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 26th, 2026: Tested the app and rover at Turkey Dash. Battery life was great (the rover still had 65% charge after 2 hours of on-and-off driving), and the app’s driving controls had no issues. Nathan also submitted the app for App Store publication. We've officially received all needed components for both rovers. Over the next two months, we'll shift our focus from building to preparing our project for competition submissions and working with AgriLife to get the rovers working on their farms.
                   </p>
                   </div>

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11264.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                          <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11260.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                 
 <div className="flex-[0_0_65%] sm:flex-[0_0_32%] min-w-0 snap-start self-start flex flex-col items-center justify-start py-2 rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
  <video
    src="/11261.mov"
    controls
    muted
    preload="metadata"
    className="w-[45%] h-auto object-contain block"
  >
    Your browser does not support the video tag.
  </video>
</div>




                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11262.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

            
                </div>

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 25th: Altitude was much more stable once the rover had an RTK fix, and it detected a 3-inch lift from the ground. Nathan bought a SIM card and Waveshare SIM dongle so the rover will have a wifi connection on the field.
</p>
                   </div>
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="/11251.mp4"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                                 
                </div>
                </div>


<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 24th, 2026: We created an app that lets us fully control the rover from our phones. It logs GPS, soil moisture, temperature, and mound-status data; controls sensors and rover movement; and easily logs stability metrics as the rover drives. However, altitude measurements from RTK GPS (which determine the mound status being logged) are very unstable in RTK float. Tomorrow, we will test the rover outdoors to check altitude stability when it gets an RTK fix. We plan to put this app on the App Store so farmers can access it on their devices. Later, we will adapt it to monitor multiple autonomous rovers and generate heatmaps as soon as they finish sampling.
                   With this app, we should be able to collect soil and stability data on the same day.
                             Also, the soil sensor still isn’t connected because the rover needs to power both the linear actuator and soil sensor from the same DC port on our power bank, so today we bought a 1 male-to-2 female DC power splitter cable. 

</p>
                   </div>
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

                     <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11243.PNG"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>

                        <figcaption>Demo mode</figcaption>
                      
                    </div>
                        <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11244.PNG"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>

                        <figcaption>Demo mode</figcaption>
                      
                    </div>
                        <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11245.PNG"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>

                        <figcaption>Demo mode</figcaption>
                      
                    </div>
                    </div>

    

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 23rd, 2026: Nathan finished the code that logs rover stability metrics, so we officially have all the code we need for the December farm visit! We plan to split the visit up into two days. On the first day, we will collect only soil data to generate the maps (moving the rover by hand to points and extending the actuator). On the second day, we will collect rover driving metrics (stability, arrival error, and GPS error).
</p>
                   </div>

      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11231.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11232.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                 
             
                </div>

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 22nd, 2026: Nathan received the rover back from Landon and reattached the new sensor adapter. It fit perfectly and moved smoothly through the hole without touching the rover's motors. 
                   </p>
                   </div>
                    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                        <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                  <figure className="flex flex-col flex-1">
        <div className="w-full aspect-video overflow-hidden">
            <video
                src="/11222.MOV"
                controls
                muted
                preload="metadata"
                className="w-full h-full object-contain block"
            >
                Your browser does not support the video tag.
            </video>
        </div>
        <figcaption className="mt-4 text-sm leading-relaxed">
        
        </figcaption>
    </figure>
    </div>
                  
                       <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11221.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                     
                
                                 
           
                </div>
            

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 15th - 21st, 2026: Landon extended the rover treads, printed the redesigned sensor adapter (which ended up fitting perfectly), redesigned and reprinted the ESP and battery holders, and created the final rover cover. 

                   


                   </p>
                   </div>

                                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                
                   <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11211.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                       <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/11212.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                     
                
                                 
           
                </div>
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 18th, 2026: Science fair category selection and final revisions to research plan. Once Nathan gets the rover back from Landon, he will also need to code it to collect stability and cross-track error data to measure driving performance. 


                   </p>
                   </div>

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

   
                   
                 <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 14th, 2026: For now, the moisture rover will be manually controlled. We will also manually log mound status instead of using the GPS's elevation change. Landon will get the rover tomorrow to design the cover, add weight to the base, and test his extended treads for more stability. Next month, we will work toward getting everything autonomous!


                   </p>
        
                 </div>
                  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                
        
                   <div className="w-[48%] aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <iframe
                                className="w-full h-full"
                                src="https://youtube.com/embed/PUOUHrEKuKA"
                                title="October 4th, 2026 update"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        </div>  
 <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 13th, 2026: Landon and Nathan were interviewed by FIRST LEGO League to discuss their experiences with AgraBhi and how those experiences can inform students working on BIOGLOW. Interview video will be shared here once uploaded to Youtube.
                   </p>
                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 11th, 2026: Nathan got the rover to drive to a waypoint (both autonomous and teleop) using the radios. Next steps: Get it so we can use the radios to control penetration and measurement collection, get GPS to track elevation changes to determine if it is on a mound or furrow.

                   </p>
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
        <video
            src="/11111.MOV"
            controls
            muted
            preload="metadata"
            className="w-full h-auto aspect-video object-cover object-[center_75%] block"
        >
            Your browser does not support the video tag.
        </video>
    </div>
</div>
               
                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 10th, 2026: We printed part of the bottom half of the cover; it fit better than expected! Nathan fixed issues with the cover leaving too large a gap behind the rover and with the peg fitting, made the cover thinner overall, and sent the revised design to Landon for full printing.
</p>

      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                
                   <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1101.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                       <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1104.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                     
                  <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1103.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                                 
           
                </div>


                 <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 9th, 2026: Nathan got treaded rover driving and coded it to drive forward a small distance, stop, extend its actuator (for sensor penetration), and retract. The rover cover is still being printed. We're only printing the bottom half because that's all we need to check its dimensions. If it fits, we'll print the rest of the cover and put it on the rover.
Next steps: Getting it to navigate and detect elevation changes with RTK, increase weight on bottom (up to 10 pounds) to lower center of gravity for stability, radio communication. 



</p>

 <div className="flex flex-col space-y-1 text-xs text-slate-400 mb-4">
      <span>Example scenario for November farm visit:</span>
  <span className="font-bold">Go</span>
  <span className="font-mono">[ROVER DRIVING TO POINT 1]</span>
  <span className="font-mono">[ROVER ARRIVED AT POINT 1]</span>
  <span className="font-mono">[ROVER IS SUPPOSED TO BE AT A MOUND, USING RTK GPS TO VERIFY]</span>
  <span className="font-mono">[DRIVING BACKWARD AND TRACKING ELEVATION CHANGE]</span>
  <span className="font-mono">[DRIVING FORWARD AND TRACKING ELEVATION CHANGE]</span>
  <span className="font-mono">[CONFIRMED: I AM ON A MOUND]</span>
  
  <span className="mt-2 font-bold">Extend</span>
  <span className="font-mono">[ACTUATOR EXTENDING]</span>
  <span className="mt-2 font-bold">Stop</span>
  <span className="font-mono">[ACTUATOR STOPPED]</span>
  <span className="mt-2 font-bold">Measure</span>
  <span className="font-mono">[LOGGED MOUND, MOISTURE, TEMP, LOCATION]</span>
  <span className="mt-2 font-bold">Retract</span>
  <span className="font-mono">[ACTUATOR RETRACTED]</span>

  
  <span className="mt-2 font-bold">Go</span>
  <span className="font-mono">[ROVER DRIVING TO POINT 2]</span>
  <span className="font-mono">[ROVER IS SUPPOSED TO BE AT A FURROW, USING RTK GPS TO VERIFY]</span>
  <span>etc</span>
</div>

       <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="/1191.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                                 
                </div>
                   <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1192.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>
                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <video
                            src="/1193.MOV"
                            controls
                            muted
                            preload="metadata"
                            className="w-full h-auto aspect-video object-cover block"
                        >
                            Your browser does not support the video tag.
                        </video>
                                 
                </div>
                </div>


     <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 7th, 2026: Nathan finished the final rover cover design and fixed the sensor adapter. He designed pegs that match exactly to the holes on the side of the rover. Landon will print everything tomorrow.

</p>
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1171.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1172.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                        
                      
                    </div>
<div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1174.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                        
                      
                    </div>
<div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1173.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                        
                      
                    </div>

           

          
               
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 3rd, 2026: Started designing the rover cover. We're planning to push pegs into the side holes to hold the cover up. We need a way to reattach the top and bottom halves of the cover after printing (we split it into two halves because our 3D printer has a printing height limit). Landon and Nathan were also invited for a 20 minute presentation at the November 10th CropTwin AI meeting.


</p>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1131.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1132.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>

           

          
               
                </div>

                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 2nd, 2026: The rover detected a small elevation change (when it was lifted approx. 5 inches) using its RTK GPS, allowing it to set the is_mound variable for every point it samples in the field.


</p>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1123.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>

           

          
               
                </div>



                <p className="text-slate-400 leading-relaxed mb-4">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                   November 1st, 2026: Nathan set up panorama capture with the Pi 0 by taping the camera and board to a box and manually rotating it in small increments. He used a script on the Pi 0 to take a picture after each rotation. Then, he sent the individual images to the Pi 5, where another program stitched them together using OpenCV and saved the final panorama to the SSD.

How this applies to the rover: Instead of turning continuously, the arm will rotate in small increments and signal the Pi 0 to take a picture after each step. Once the arm is done turning and taking pictures, it will tell the Pi 0 to send all the images to the Pi 5 for stitching and storage.


</p>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
               
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                       <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1121.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                      
                    </div>

                    {/* Image 2 */}
            <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                          <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1122.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                        </figure>
                           <figcaption className="mt-4 text-sm leading-relaxed">
                               Gaps are likely due to hand movements
                            </figcaption>
                    </div>

          
               
                </div>
            </div>
        ),
    },
    {
        name: "December",
        year: "2026",
        content: (
            <div className="text-slate-500 pt-1">

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 31st, 2026: Simplified the wiring a lot (no motor drivers or fuse block needed anymore), and cadded screw holes for the switch and new motor controller.
                </p>
                     </div> 
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12311.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/123121.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/123131.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>
                    
                   
                    </div> 
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 27th, 2026: Minor updates to CAD and finalized all screws and nuts for mounting the components.
                </p>
                     </div>  

 <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12271.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>

                   
                    
                   
                    </div> 

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 26th, 2026: Nathan finished designing the mounts for the rover components, and we now have a full CAD model of the finished rover.
                </p>
                     </div>  

 <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12261.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>

                   
                    
                   
                    </div> 

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 25th, 2026: Nathan laid out every single component that will be on the rover in CAD with their exact dimensions so that he can design mounts for holding everything before the parts arrive. Landon is finishing printing a 1:1 replica of the chassis to test on the farm next Saturday to make sure the rover is big enough to drive stably in the field. 
                </p>
                     </div>  

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12251.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>

                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12252.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>
                    
                   
                    </div> 

  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 24th, 2026: We finished planning and understanding the full wiring and assembly of the new rover. We will finalize all parts by January 4th, 2027 (this is when our stores will start shipping again after the holidays).
                </p>
                     </div>  

                        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12242.png"
                                alt="Locked in"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                            
                    </div>
                    
                   
                    </div> 

   <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 21st, 2026: Redesigned the bottom plate to mount on the new chassis and app was published to Apple app store. 
                </p>
                     </div>  

                        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12211.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    


                      <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12213.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                         <figure>
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                          
                            <img
                                src="/12212.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                             
                        </div>
                        </figure>
                         <figcaption className="mt-4 text-sm leading-relaxed">
                               Rover layout diagram, generated by Google Gemini
                            </figcaption>
                            
                    </div>
                    
                   
                    </div> 
                      
         <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 20th, 2026: We've decided to build our own Gobilda Bravo. The chassis is about the same width as the furrows and has significantly larger treads for better stability on the field. We're ordering all parts tomorrow.
                </p>
                     </div>   
                     
           <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

              
                      <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12203.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    </div>            
    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">



                
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 15th, 2026: Finished getting results from oven drying, and full paper sent for publication in ECPA proceedings. <span> </span><a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="/paperv64.pdf"
                            className="underline hover:text-emerald-300 text-emerald-400"
                        >
                            View paper.
                        </a></p>


                  </div> 


 <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
<p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 13th - 14th, 2026: Ground truth samples were dried to validate the models.
                </p>
                
</div>

<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar mt-4">
            

                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12123.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12121.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12122.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12124.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    </div>  

 <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
<p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 12th, 2026: Heatmaps are looking good, preliminary results show a LOOCV RMSE of 2.79% and r^2 = 0.589 for the moisture map using regression kriging with bed status as a covariate (i.e., whether a point is a bed or a furrow). However, temperature seemed to be pretty much the same across the field (after adjusting for changes throughout the day). Nathan will oven dry samples for ground truth comparisons this weekend. <span> </span>
             <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="/map1211visit.html"
                            className="underline hover:text-emerald-300 text-emerald-400"
                        >
                            View heatmaps.
                        </a>
                </p>
                
</div>


            <div className="flex gap-4 mt-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">



                
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 11th, 2026: December farm visit! Rovers did not drive on the field, this was just to validate the models and the RTK GNSS. We manually placed the rover at all sample points.</p>


                  </div> 
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12111.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12112.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12113.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12114.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/12115.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    </div>  

            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">



                
  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 8th, 2026: We're looking into Superdroidrobots to replace the Waveshare rover hardware so it can drive better on the field.
                  </p>


                  </div>   


                    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1281.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                    </div>   
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                December 7th, 2026: We went to the farm to test the rover's mechanics. It wasn't able to drive well on the terrain, mud would often get stuck between the treads and plate, and it needs significantly more clearance to drive over the leftover crops. We underestimated the stickiness of the soil and how that would affect driving. We're going to find a stronger chassis kit while keeping the rest of the hardware pretty much the same as it is now (i.e. the penetration mechanism, pi, arduino, and autonomous navigation code still work, we just need better hardware for it to drive on a field).
             
                  </p>

                  </div>

                  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                        <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                
        <div className="w-full aspect-video overflow-hidden">
            <video
                src="/12071.mov"
                controls
                preload="metadata"
                className="w-full h-full object-contain block"
            >
                Your browser does not support the video tag.
            </video>
        </div>
        </div>

         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                
        <div className="w-full aspect-video overflow-hidden">
            <video
                src="/12072.mov"
                controls
                preload="metadata"
                className="w-full h-full object-contain block"
            >
                Your browser does not support the video tag.
            </video>
        </div>
        </div>
        </div>

             <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                  November 30th - December 5th, 2026: Landon finished extending the treads, printed the final cover, and reprinted a stronger adapter and guiding rods. Nathan finalized farm visit dates with Mr. Taylor.
                  </p>
                   </div>



                     <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
            

                 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1244.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
                

     
                  <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1261.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>


 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1262.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>


                         <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1241.jpeg"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>

                     <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1243.jpeg"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1242.jpeg"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>
 <div className="flex-[0_0_85%] sm:flex-[0_0_48%] min-w-0 snap-start flex flex-col">
                        <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                            <img
                                src="/1245.png"
                                alt="August progress 1"
                                className="w-full h-full object-contain pointer-events-none"
                            />
                        </div>
                    </div>


            
                </div>
            </div>
        ),
    },
    {
        name: "January",
        year: "2027",
        content: (
            <div className="text-slate-500 pt-1">
<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">

  <p className="text-slate-400 leading-relaxed">
                    
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3 mb-[2px]"></span>
                January 2nd, 2027: We confirmed the Bravo chassis will be able to reliably drive on the field but will need to shorten the beams and design a narrower plate for the in-season rover.
                </p>
                </div>



            </div>
        ),
    },
    {
        name: "February",
        year: "2027",
        content: (
            <div className="text-slate-500 italic pt-1">No updates yet.</div>
        ),
    },
    {
        name: "March",
        year: "2027",
        content: (
            <div className="text-slate-500 italic pt-1">No updates yet.</div>
        ),
    },
    {
        name: "April",
        year: "2027",
        content: (
            <div className="text-slate-500 italic pt-1">No updates yet.</div>
        ),
    },
    {
        name: "May",
        year: "2027",
        content: (
            <div className="text-slate-500 italic pt-1">No updates yet.</div>
        ),
    },
];

export default function About() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [selectedYear, setSelectedYear] = useState("2027");
    const [currentMonthIndex, setCurrentMonthIndex] = useState(0);

    const mainRef = useRef(null);
    const shouldScrollToBottomRef = useRef(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // Unique years in order (["2026", "2027"]) and months for the active year only
    const years = [...new Set(MONTHS_DATA.map((month) => month.year))];
    const yearMonths = MONTHS_DATA.filter((month) => month.year === selectedYear);

    const currentYearIndex = years.indexOf(selectedYear);
    const prevYear = currentYearIndex > 0 ? years[currentYearIndex - 1] : null;
    const nextYear =
        currentYearIndex < years.length - 1 ? years[currentYearIndex + 1] : null;

    useLayoutEffect(() => {
        if (!shouldScrollToBottomRef.current) return;
        shouldScrollToBottomRef.current = false;

        const scrollToBottom = () => {
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: "instant",
            });
        };

        scrollToBottom();

        const el = mainRef.current;
        if (!el) return;

        let lastScrollHeight = document.documentElement.scrollHeight;

        const stopPinning = () => {
            clearTimeout(timeoutId);
            observer.disconnect();
            window.removeEventListener("wheel", stopPinning);
            window.removeEventListener("touchstart", stopPinning);
            window.removeEventListener("keydown", stopPinning);
        };

        const observer = new ResizeObserver(() => {
            const distanceFromBottom =
                lastScrollHeight - (window.scrollY + window.innerHeight);

            if (distanceFromBottom > 50) {
                stopPinning();
                return;
            }

            scrollToBottom();
            lastScrollHeight = document.documentElement.scrollHeight;
        });

        const timeoutId = setTimeout(stopPinning, 3000);
        observer.observe(el);
        window.addEventListener("wheel", stopPinning, { passive: true });
        window.addEventListener("touchstart", stopPinning, { passive: true });
        window.addEventListener("keydown", stopPinning);

        return stopPinning;
    }, [currentMonthIndex, selectedYear]);

    const handleSelectMonth = (idx) => {
        if (idx !== currentMonthIndex) {
            shouldScrollToBottomRef.current = true;
            setCurrentMonthIndex(idx);
        }
    };

    const handlePrev = () => {
        if (currentMonthIndex > 0) {
            shouldScrollToBottomRef.current = true;
            setCurrentMonthIndex(currentMonthIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentMonthIndex < yearMonths.length - 1) {
            shouldScrollToBottomRef.current = true;
            setCurrentMonthIndex(currentMonthIndex + 1);
        }
    };

    const handlePrevYear = () => {
        if (prevYear) {
            const prevYearMonths = MONTHS_DATA.filter(
                (month) => month.year === prevYear
            );
            shouldScrollToBottomRef.current = true;
            setSelectedYear(prevYear);
            // Opens on the last month of 2026 (December). Change to 0 to open on May 2026 instead.
            setCurrentMonthIndex(prevYearMonths.length - 1);
        }
    };

    const handleNextYear = () => {
        if (nextYear) {
            shouldScrollToBottomRef.current = true;
            setSelectedYear(nextYear);
            setCurrentMonthIndex(0); // Opens on the first month of 2027 (January)
        }
    };

    const activeMonth = yearMonths[currentMonthIndex];

    return (
        <div className="min-h-screen bg-[#0D1117] text-[#E2E8F0] font-sans overflow-x-hidden flex flex-col justify-between">
            {/* Dynamic style tag to ensure scrollbar hiding behaves cleanly on all mobile web views */}
            <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

            <div className="flex-1 flex flex-col">
                {/* Navigation Bar */}
                <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D1117]/80 backdrop-blur-md border-b border-slate-800">
                    <div className="max-w-full mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                        {/* Logo Link */}
                        <div className="flex items-center text-lg sm:text-xl font-bold tracking-tighter text-white whitespace-nowrap">
                            <div>
                                <a
                                    href="https://agrabhi.com"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href =
                                            "https://agrabhi.com";
                                    }}
                                    className="cursor-pointer"
                                >
                                    <div className="flex items-center justify-center md:justify-start">
                                        <img
                                            src={logo}
                                            alt="Logo"
                                            className="h-6 w-auto"
                                        />
                                        <h2 className="text-xl font-bold text-white leading-none">
                                            Agra
                                            <span className="text-emerald-400">
                                                Bhi
                                            </span>
                                        </h2>
                                    </div>
                                </a>
                            </div>

                            {/* Kept and styled to fit perfectly on mobile screens */}
                            <p className="px-2.5 sm:px-3 text-sm sm:text-sm font-normal text-slate-400">
                                in collaboration with
                            </p>
                            <img
                                src={agrilife}
                                alt="AgriLife Logo"
                                className="h-8 sm:h-9 w-auto translate-y-[1px]"
                            />
                        </div>

                        {/* Desktop Nav Links */}
                        <div className="hidden md:flex items-center gap-8">
                            <a
                                href="https://agrabhi.com/"
                                onClick={(e) => {
                                    e.preventDefault();
                                    window.location.href =
                                        "https://agrabhi.com/";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                Home
                            </a>
                     
                            <a
                                href="https://agrabhi.com/updates.html"
                                onClick={(e) => {
                                    e.preventDefault();
                                    window.location.href =
                                        "https://agrabhi.com/updates.html";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-emerald-400 hover:text-emerald-500 transition-colors"
                            >
                                Project Updates
                            </a>

                            <a
                                href="https://agrabhi.com/about.html"
                                onClick={(e) => {
                                    e.preventDefault();
                                    window.location.href =
                                        "https://agrabhi.com/about.html";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                About Us
                            </a>

                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://github.com/nathan-sharma/AgraBhi"
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                GitHub
                            </a>

                        </div>

                        {/* Mobile Menu Toggle Button */}
                        <button
                            onClick={toggleMenu}
                            className="md:hidden text-slate-400 hover:text-white focus:outline-none ml-2"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16m-7 6h7"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* Mobile Nav Links */}
                    {isMenuOpen && (
                        <div className="md:hidden bg-[#0D1117] border-b border-slate-800 px-6 py-4 flex flex-col gap-4">
                            <a
                                href="https://agrabhi.com/"
                                onClick={(e) => {
                                    e.preventDefault();
                                    window.location.href =
                                        "https://agrabhi.com/";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                Home
                            </a>
                        
                            <a
                                href="https://agrabhi.com/updates.html"
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleMenu();
                                    window.location.href =
                                        "https://agrabhi.com/updates.html";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-emerald-400 hover:text-emerald-500 transition-colors"
                            >
                                Project Updates
                            </a>

                            <a
                                href="https://agrabhi.com/about.html"
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleMenu();
                                    window.location.href =
                                        "https://agrabhi.com/about.html";
                                }}
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                About Us
                            </a>

                            <a
                                href="https://github.com/nathan-sharma/AgraBhi"
                                onClick={toggleMenu}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-emerald-500 transition-colors"
                            >
                                GitHub
                            </a>

                       

                     
                        </div>
                    )}
                </nav>
                {/* Main Content Area */}
                <main ref={mainRef} className="pt-24 px-6 max-w-6xl w-full mx-auto flex-1 flex flex-col">
                    {/* Content block grows dynamically to fill space */}
                    <div className="flex-1 flex flex-col">
                        {/* Header Title Section for Active Month */}
                        <div className="flex items-center gap-3 mb-6 shrink-0">
                            <h2 className="text-3xl font-bold text-white">
                                {activeMonth.name}
                            </h2>
                        </div>

                        {/* Dynamic content rendering */}
                        <div className="transition-all duration-300 ease-in-out">
                            {activeMonth.content}
                        </div>
                    </div>

                    {/* Tight Controls Section - Spacing variables match your original exact settings */}
                   {/* Tight Controls Section */}
<div className="flex flex-col items-center justify-center border-t border-slate-800/60 shrink-0 py-3 gap-1">
    <div className="flex items-center gap-2.5 sm:gap-5 max-w-full justify-center">
        {/* Separate Previous Year Arrow (only shown when viewing 2027) */}
        {prevYear && (
            <button
                onClick={handlePrevYear}
                className="flex items-center gap-1 px-2.5 py-2 rounded-full border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-emerald-400 transition-all shrink-0"
                aria-label={`View ${prevYear} updates`}
            >
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                    />
                </svg>
                <span>{prevYear}</span>
            </button>
        )}

        {/* Previous Month Arrow Button */}
        <button
            onClick={handlePrev}
            disabled={currentMonthIndex === 0}
            className={`flex items-center justify-center p-2 rounded-full border transition-all shrink-0 ${
                currentMonthIndex === 0
                    ? "border-slate-800 text-slate-600 cursor-not-allowed"
                    : "border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
            }`}
            aria-label="Previous Month"
        >
            <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                />
            </svg>
        </button>

        {/* Pagination Dots - Only for the selected year */}
        <div className="flex items-center gap-2.5 max-w-[145px] xs:max-w-[200px] sm:max-w-md overflow-x-auto py-1 px-2 no-scrollbar flex-nowrap">
            {yearMonths.map((month, idx) => (
                <button
                    key={`${month.name}-${month.year}`}
                    onClick={() => handleSelectMonth(idx)}
                    title={`${month.name} ${month.year}`}
                    className={`h-2.5 rounded-full transition-all duration-300 shrink-0 ${
                        idx === currentMonthIndex
                            ? "w-6 bg-emerald-400"
                            : "w-2.5 bg-slate-600 hover:bg-slate-400"
                    }`}
                />
            ))}
        </div>

        {/* Next Month Arrow Button */}
        <button
            onClick={handleNext}
            disabled={currentMonthIndex === yearMonths.length - 1}
            className={`flex items-center justify-center p-2 rounded-full border transition-all shrink-0 ${
                currentMonthIndex === yearMonths.length - 1
                    ? "border-slate-800 text-slate-600 cursor-not-allowed"
                    : "border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
            }`}
            aria-label="Next Month"
        >
            <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M9 5l7 7-7 7"
                />
            </svg>
        </button>

        {/* Separate Next Year Arrow (only shown when viewing 2026) */}
        {nextYear && (
            <button
                onClick={handleNextYear}
                className="flex items-center gap-1 px-2.5 py-2 rounded-full border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-emerald-400 transition-all shrink-0"
                aria-label={`View ${nextYear} updates`}
            >
                <span>{nextYear}</span>
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M13 5l7 7-7 7M5 5l7 7-7 7"
                    />
                </svg>
            </button>
        )}
    </div>

    {/* Contextual indicator label right below the dots */}
    <span className="text-xs tracking-wider font-semibold uppercase text-slate-500 select-none">
        {activeMonth.name} {activeMonth.year}
    </span>
</div>
                </main>
            </div>

            {/* Tighter Bottom Footer */}
            <footer className="border-t border-slate-800 bg-[#0D1117] py-8">
                <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-y-2 md:gap-6">
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start  mb-1">
                            <img src={logo} alt="Logo" className="h-5 w-auto" />
                            <h2 className="text-lg font-bold text-white leading-none">
                                Agra
                                <span className="text-emerald-400">Bhi</span>
                            </h2>
                        </div>
                        <p className="text-xs text-slate-400">
                            Created by{" "}
                            <span className="text-slate-200">
                                Nathan Sharma & Landon Morrison
                            </span>
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-x-6 gap-y-0 md:gap-y-1 text-center">
                        <a
                            href="mailto:nathansharma007@gmail.com"
                            className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                            nathansharma007@gmail.com
                        </a>

                        <a
                            href="mailto:morrisonlandon51@gmail.com"
                            className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                            morrisonlandon51@gmail.com
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}