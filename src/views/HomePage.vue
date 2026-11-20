<template>
  <div class="overflow-x-hidden">
    <div class="min-h-screen">
      <div class="relative h-screen min-h-[400px] max-h-[670px] sm:max-h-[800px] lg:max-h-[900px] xl:max-h-[1000px]">
        <div class="absolute inset-0 bg-black opacity-60"></div>
        <img src="../assets/Hanga-24/home/hero-section.jpg" alt="Background" class="h-full w-full object-cover">

        <NavBar class="absolute top-0 left-0 w-full" />

        <div
          class="font-futura absolute text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl top-[30%] left-1/2 w-full -translate-x-1/2 px-4 sm:top-1/3 sm:left-8 sm:w-auto sm:translate-x-0 sm:px-0 md:left-12 lg:left-16 xl:left-20 xl:top-1/4 text-center sm:text-left">
          <h1 v-for="(line, index) in heroText" :key="index" class="hero-text"
            :style="{ animationDelay: `${index * 0.8}s` }">
            {{ line }}
          </h1>
        </div>

        <div class="absolute top-2/3 left-1/2 w-full -translate-x-1/2 px-4 sm:left-12 sm:w-auto sm:translate-x-0 sm:px-0 lg:left-20 xl:left-26">
          <div class="flex flex-col items-center sm:flex-row sm:items-start sm:space-x-6 space-y-4 sm:space-y-0">
             <button
              class="hero-button p-3 px-6 font-gramatika bg-white text-black font-semibold hover:bg-tangerine hover:text-white transition-all duration-300">
              <a href="https://qtems.qtsoftwareltd.com/p/EMS-EVT-ORG-qt-global-software-ltd-hanga-pitchfest-2026-registrat-other-8185c4e5c2c447629c0d80cc98c699fa-54249"
                target="_blank" rel="noopener noreferrer">Apply for event</a>
            </button>
            <button @click="showVideo = true"
              class="hero-button p-3 px-6 mt-8 font-gramatika border text-white font-semibold hover:bg-tangerine hover:text-white flex items-center space-x-2 transition-all duration-300">
              <span>Impact Video</span>
              <i class="fa fa-play-circle" aria-hidden="true"></i>
            </button>

          </div>
          <img src="../assets/gvticons.svg" class="mt-8 mx-auto w-40 max-w-full sm:mx-0 sm:w-auto xl:mt-12 hero-image " alt="Government Icons">

        </div>
      </div>

      <!-- Video Modal -->
      <div v-if="showVideo" class="fixed inset-0 z-[9999] flex h-screen w-screen items-center justify-center bg-black">
        <!-- Close button -->
        <button @click="showVideo = false" class="fixed right-4 top-4 z-[10000] text-white">
          <i class="fa fa-times text-white fa-2x" aria-hidden="true"></i>
        </button>

        <video controls autoplay class="w-screen max-h-[80vh] bg-black object-cover sm:h-screen sm:max-h-none">
          <source src="/assets/output.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div class="w-full bg-white lg:ml-16 sm:ml-0">
        <div class="w-full px-4 mt-32 fade-in">
          <p class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl">IGNITING AND INSPIRING </p>
          <p class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl">INNOVATION – 6 YEARS STRONG</p>
        </div>

        <div class="flex flex-col md:flex-row mt-20">
          <div class="w-full md:w-2/3 mb-4 md:mb-0 px-4">
            <img src="../assets/Hanga-24/home/inno-section-2.jpg" alt="Students" class="w-full h-auto fade-in">
            <div class="fade-in">
              <p class="font-gramatika mt-8 text-darknavy text-lg sm:text-xl">
                We believe in empowering innovators solving some
              </p>
              <p class="font-gramatika text-darknavy text-lg sm:text-xl">
                of the dire challenges in Rwanda and beyond.
              </p>
              <router-link to="/about-us">
                <button
                  class="mr-8 mt-6 py-4 px-8 font-gramatika bg-tangerine text-white font-semibold transition-all duration-300 hover:scale-105">
                  Learn more <i class="fa fa-chevron-right" aria-hidden="true"></i>
                </button>
              </router-link>
            </div>
          </div>

          <div class="w-full md:w-1/3 space-y-4 px-4 lg:mr-28 sm:mr-0">
            <img src="../assets/Hanga-24/home/inno-section-1.jpg" alt="Speaker" class="w-full h-auto fade-in">
            <img src="../assets/Hanga-24/home/inno-section-3.jpg" alt="Audience" class="w-full h-auto fade-in">
          </div>
        </div>
      </div>



      <h1 class="font-futura  text-4xl md:text-7xl text-navy  ml-4 md:ml-12 mt-32 ">2025 TOP 5
      </h1>


      <div class="grid grid-cols-2  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5  mt-8  ">

        <div v-for="startup in filteredStartups" :key="startup.name"
          class="relative h-[500px] w-full flex-shrink-0 overflow-hidden" :class="startup.class">

          <img :src="startup.image" :alt="startup.name"
            class="absolute inset-0 w-full h-full object-cover object-center" loading="lazy"
            style="image-rendering: -webkit-optimize-contrast; image-rendering: crisp-edges;">
          <div class="absolute inset-0"
            style="background: linear-gradient(to bottom, rgba(1, 9, 48, 0.05) 0%, rgba(1, 9, 48, 0.2) 50%, rgba(1, 9, 48, 0.8) 100%);">
          </div>
          <div class="text-3xl lg:text-4xl font-futura text-white absolute inset-0 flex items-center justify-center">
            <div v-if="startup.top25" class="absolute top-0 left-4">
              <img src="../assets/label.svg" alt="" class="h-20 w-20" />

            </div>
            <div class="space-y-4 ">

              <div class=" mt-72">
                <p class="text-center">
                  {{ startup.startup }}
                </p>
              </div>

              <div class="">

                <p class="text-white font-gramatika text-lg lg:text-xl ">{{ startup.name }} </p>
              </div>
            </div>
          </div>

        </div>
      </div>




      <!-- hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh -->

      <div
        class="flex flex-wrap justify-center lg:mr-4 sm:mr-0 lg:justify-between gap-y-12 gap-x-8 lg:gap-x-16 px-4 lg:px-20 mt-48">
        <div v-for="(item, index) in statsItems" :key="index"
          class="w-full sm:w-1/2 lg:w-1/4 space-y-4 text-center lg:text-left fade-in">
          <img :src="item.image" class="max-w-[150px] sm:max-w-[180px] lg:max-w-[200px] mx-auto lg:mx-0">
          <hr class="border-t border-gray-300 mx-auto lg:mx-0">
          <div>
            <p class="font-futura text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-navy">
              <span ref="countUp">{{ item.currentValue }}</span>{{ item.suffix }}
            </p>
            <p class="text-lightblue font-gramatika text-xl sm:text-2xl">{{ item.description }}</p>
          </div>
        </div>
      </div>

      <!-- Rest of the sections... -->
      <div class="relative h-auto min-h-[600px]">
        <div class="mt-20 py-16 sm:mt-32 bg-cover h-full"
          :style="{ backgroundImage: `url(${require('@/assets/notched.svg')})` }">
          <div class="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:justify-between">

            <!-- Text Section with fade-in animation -->
            <div
              class="space-y-8 sm:space-y-10 lg:space-y-16 mt-20 sm:mt-32 lg:mt-26 ml-4 sm:ml-8 md:ml-12 p-4 sm:p-6 md:p-8 w-full lg:w-7/12 text-left fade-in">
              <div>
                <h2
                  class="text-5xl sm:text-5xl md:text-7xl lg:text-7xl xl:text-7xl 3xl:text-8xl text-white font-futura mb-4">
                  PITCH YOUR IDEA FOR
                </h2>
                <h2
                  class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-7xl 3xl:text-8xl text-white font-futura mb-4">
                  FUNDING
                </h2>
              </div>
              <div>
                <p class="text-xl sm:text-2xl md:text-3xl lg:text-2xl text-white font-gramatika">
                  The largest in-person technology event in Rwanda designed to ignite & inspire innovation, Hanga
                  Pitchfest is returning for its sixth edition.
                </p>
              </div>
              <router-link to="/pitch">
                <button
                  class="bg-tangerine  mt-10 text-white text-md sm:text-xl py-3 sm:py-4 px-8 sm:px-12 hover:bg-orange-500 font-gramatika hover:scale-105 transition-all duration-300 ease-in-out">
                  Pitch at Hanga <i class="fa fa-chevron-right h-2 w-2" aria-hidden="true"></i>
                </button>
              </router-link>
            </div>

            <!-- Image Section with slide-in animation -->
            <div
              class="text-white mt-12 p-4 sm:p-6 md:p-8 lg:justify-end lg:flex-shrink-0 w-full lg:w-auto lg:max-w-[40%] flex  fade-in slide-in-visible">
              <img src="../assets/Hanga-24/home/pitch.png"
                class="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-none h-auto object-contain">
            </div>

          </div>
        </div>
      </div>





      <!-- Fifth section -->
      <div ref="observerElement6">
        <div class="ml-4 mr-4 sm:ml-6 mt-32">

          <div class="space-y-2">
            <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl">WHERE LEADERS INSPIRE</h1>
            <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl">YOUR NEXT BIG LEAP</h1>
          </div>

          <div class="flex flex-col lg:flex-row gap-6 mb-20 mt-20">

            <div class="flex-1 md:w-1/2 lg:flex-[1.3] space-y-6">

              <!-- First Image Block -->
              <div class="relative aspect-w-16 h-[60vh] aspect-h-10 cursor-pointer overflow-hidden group" @click="activeSpeaker = activeSpeaker === 1 ? null : 1">
                <img src="../assets/Hanga-24/home/speaker-2.jpg" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                <!-- Default: name at bottom -->
                <div class="absolute bottom-0 inset-x-0 flex flex-col justify-end p-4 pt-20 bg-gradient-to-t from-[#010930] to-transparent pointer-events-none transition-opacity duration-300" :class="activeSpeaker === 1 ? 'opacity-0' : 'opacity-100'">
                  <div class="mt-auto flex items-center space-x-2">
                    <hr class="w-[30px] border-2 border-tangerine">
                    <p class="font-futura text-white text-2xl drop-shadow-md">MS. AHUNNA EZIAKONWA</p>
                  </div>
                  <p class="text-tangerine font-gramatika text-sm ml-[38px]">Tap to read quote</p>
                </div>
                <!-- Active: quote centred, name at bottom -->
                <div class="absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-300"
                  :class="activeSpeaker === 1 ? 'opacity-100' : 'opacity-0 lg:group-hover:opacity-100'"
                  style="background: rgba(1, 9, 48, 0.88);">
                  <div class="flex-1 flex items-center">
                    <p class="text-white text-lg text-justify font-gramatika">
                      <span class="font-futura text-tangerine text-5xl">&ldquo;</span>
                      When we think about young people and jobs, we often approach it from the perspective of solving Africa’s youth challenges, focusing mainly on job numbers. What we don’t always recognize is that investing in this space goes beyond livelihoods; we are actually nurturing a workforce that is solving wicked development challenges. And that is what we’re seeing at Hanga.
                    </p>
                  </div>
                  <div class="flex items-center space-x-2">
                    <hr class="w-[30px] border-2 border-tangerine">
                    <p class="font-futura text-white text-2xl">MS. AHUNNA EZIAKONWA</p>
                  </div>
                </div>
              </div>

              <!-- Second Image Block -->
              <div class="relative aspect-w-16 h-[60vh] aspect-h-10 cursor-pointer overflow-hidden group" @click="activeSpeaker = activeSpeaker === 2 ? null : 2">
                <img src="../assets/Hanga-24/home/speaker-3.jpg" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                <!-- Default: name at bottom -->
                <div class="absolute bottom-0 inset-x-0 flex flex-col justify-end p-4 pt-20 bg-gradient-to-t from-[#010930] to-transparent pointer-events-none transition-opacity duration-300" :class="activeSpeaker === 2 ? 'opacity-0' : 'opacity-100'">
                  <div class="mt-auto flex items-center space-x-2">
                    <hr class="w-[30px] border-2 border-tangerine">
                    <p class="font-futura text-white text-2xl drop-shadow-md">HON. YVES IRADUKUNDA</p>
                  </div>
                  <p class="text-tangerine font-gramatika text-sm ml-[38px]">Tap to read quote</p>
                </div>
                <!-- Active: quote centred, name at bottom -->
                <div class="absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-300"
                  :class="activeSpeaker === 2 ? 'opacity-100' : 'opacity-0 lg:group-hover:opacity-100'"
                  style="background: rgba(1, 9, 48, 0.88);">
                  <div class="flex-1 flex items-center">
                    <p class="text-white text-lg text-justify font-gramatika">
                      <span class="font-futura text-tangerine text-5xl">&ldquo;</span>
                      Our vision was very simple but very clear: to identify and support Rwandan innovators, helping them turn ideas into scalable solutions. And this is what we witness today, five years later. Hanga has grown into a national initiative that is driving Rwanda's innovation ecosystem. Our special thanks go to MINICT, AGGPR, the Norrsken Foundation, and the many others who were there at the very beginning.
                    </p>
                  </div>
                  <div class="flex items-center space-x-2">
                    <hr class="w-[30px] border-2 border-tangerine">
                    <p class="font-futura text-white text-2xl">HON. YVES IRADUKUNDA</p>
                  </div>
                </div>
              </div>

            </div>

            <!-- Right Column (Single Large Image) -->
            <div class="relative min-h-[760px] md:min-h-[820px] md:w-full lg:w-3/4 flex-1 lg:flex-[2] lg:min-h-0 lg:aspect-w-16 lg:aspect-h-10 lg:h-auto cursor-pointer overflow-hidden group" @click="activeSpeaker = activeSpeaker === 3 ? null : 3">
              <img src="../assets/Hanga-24/home/speaker-1.jpg" class="w-full h-full min-h-[400px] object-cover transition-transform duration-500 group-hover:scale-105">
              <!-- Default: name at bottom -->
              <div class="absolute bottom-0 inset-x-0 flex flex-col justify-end p-6 pt-24 bg-gradient-to-t from-[#010930] to-transparent pointer-events-none transition-opacity duration-300" :class="activeSpeaker === 3 ? 'opacity-0' : 'opacity-100'">
                <div class="mt-auto flex items-center space-x-2">
                  <hr class="w-[30px] border-2 border-tangerine">
                  <p class="font-futura text-white text-3xl drop-shadow-md">HON. PAULA INGABIRE</p>
                </div>
                <p class="text-tangerine font-gramatika text-lg ml-[38px]">Tap to read quote</p>
              </div>
              <!-- Active: quote centred, name at bottom -->
              <div class="absolute inset-0 flex flex-col justify-between p-8 md:p-12 transition-opacity duration-300"
                :class="activeSpeaker === 3 ? 'opacity-100' : 'opacity-0 lg:group-hover:opacity-100'"
                style="background: rgba(1, 9, 48, 0.88);">
                <div class="flex-1 flex items-center">
                  <p class="text-white text-justify text-lg md:text-2xl font-gramatika">
                    <span class="font-futura text-tangerine text-5xl">&ldquo;</span>
                    I believe the best way to predict the future of Rwanda and Africa is to let young people build it one banana stem at a time, one smart insole at a time, one grain silo, one ambulance ride, one hospital at a time. This shows that the future is crowded with good ideas, and I sincerely hope that is exactly what it will be. To our startups, congratulations. To our partners, let's do even bigger, bolder, and more intentionally. To my fellow policymakers, let's ensure our policies and budgets match the ambition we see in this room.
                  </p>
                </div>
                <div class="flex items-center space-x-2">
                  <hr class="w-[30px] border-2 border-tangerine">
                  <p class="font-futura text-white text-3xl">HON. PAULA INGABIRE</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>



      <!---------- section six------------ -->
      <div class="px-4 ml-2 sm:px-6 lg:px-12 py-28 lg:py-24 " ref="observerElement">
        <div v-if="isVisible" class="flex flex-col lg:flex-row lg:space-x-8">
          <Transition appear name="slide-up">
            <div class="mb-8 lg:mt-44 sm:mt-20 lg:mb-0 lg:w-1/3">
              <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl mt-12 md:mt-0">CHECK OUR INITIATIVES
              </h1>
              <p class="font-gramatika text-lg sm:text-2xl text-navy mt-2">
                Hanga drives innovation in Rwanda and beyond through strategic initiatives.
              </p>
            </div>
          </Transition>

          <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 lg:w-2/3">
            <Transition appear name="slide-left">
              <div class="relative w-full sm:w-1/2 h-[50vh] sm:h-[60vh] lg:h-[75vh]">
                <img src="../assets/Hanga-24/home/hubs-initi.jpg" class="w-full h-full object-cover">
                <div class="absolute inset-0"
                  style="background: linear-gradient(to top, rgba(1, 9, 48, 0.76) 0%, rgba(1, 9, 48, 0.76) 30%, rgba(1, 9, 48, 0.2) 70%);">
                  <div class="absolute bottom-8 left-8">
                    <p class="text-white font-futura text-4xl sm:text-5xl">HANGA <br> HUBS</p>
                    <div class="mt-2">
                      <p class="text-white font-gramatika text-lg">Addressing the obstacles & gaps limiting early-stage
                        startups.</p>
                      <router-link to="/hub">
                        <a href="" class="text-white font-gramatika underline">Learn more</a>
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>

            <Transition appear name="slide-right">
              <div class="relative w-full sm:w-1/2 h-[50vh] sm:h-[60vh] lg:h-[75vh]">
                <img src="../assets/Hanga-24/home/srh-initi.jpg" class="w-full h-full object-cover">
                <div class="absolute inset-0"
                  style="background: linear-gradient(to top, rgba(1, 9, 48, 0.76) 0%, rgba(1, 9, 48, 0.76) 30%, rgba(1, 9, 48, 0.2) 70%);">
                  <div class="absolute bottom-8 left-8">
                    <p class="text-white font-futura text-3xl sm:text-5xl">HANGA <br> SRH</p>
                    <div class="mt-2">
                      <p class="text-white font-gramatika">Revolutionizing Sexual and Reproductive Health in Africa.</p>
                      <router-link to="/srh">
                        <a href="" class="text-white font-gramatika underline">Learn more</a>
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>

            <Transition appear name="slide-right">
              <div class="relative w-full sm:w-1/2 h-[50vh] sm:h-[60vh] lg:h-[75vh]">
                <img src="../assets/idea.jpeg" class="w-full h-full object-cover">
                <div class="absolute inset-0"
                  style="background: linear-gradient(to top, rgba(1, 9, 48, 0.76) 0%, rgba(1, 9, 48, 0.76) 30%, rgba(1, 9, 48, 0.2) 70%);">
                  <div class="absolute bottom-8 left-8">
                    <p class="text-white font-futura text-3xl sm:text-5xl">HANGA VENTURE IGNITE</p>
                    <div class="mt-2">
                      <p class="text-white font-gramatika">Fueling early-stage Rwandan startups with funding.</p>
                      <router-link to="/ignite">
                        <a href="" class="text-white font-gramatika underline">Learn more</a>
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>

          </div>
        </div>
      </div>

      <!--------section seven------->
      <div ref="observerElement1">

        <div v-if="isVisible1" class="relative w-full mt-8 md:mt-16 lg:mt-8 mb-3">
          <div class="absolute inset-0 bg-black opacity-70"></div>
          <img src="../assets/Hanga-24/home/dont-misss.jpg" alt=""
            class="w-full h-[350px] md:h-80 lg:h-[700px] object-cover">
          <div class="absolute inset-0 flex flex-col mt-32 justify-center px-4 md:px-8 lg:px-12">
            <Transition appear name="slide-left">
              <p class="font-futura text-white text-4xl sm:text-5xl md:text-7xl mb-4 ">DON'T MISS OUT</p>
            </Transition>
            <div class="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8">
              <Transition appear name="slide-left">
                <div class="w-full md:w-2/3 lg:w-3/4">
                  <p class="text-white font-gramatika text-base md:text-lg lg:text-2xl">
                    The largest in-person technology event in Rwanda designed to ignite & inspire innovation,
                    Hanga Pitch Fest is returning for its sixth edition.
                  </p>
                </div>
              </Transition>
              <div class="w-full md:w-1/3 lg:w-1/4 flex justify-start md:justify-end">
                <Transition appear name="slide-right">
                  <button
                    class="font-gramatika text-white text-xl border rounded-full px-8 py-2 hover:bg-tangerine transition duration-300">
                    <a href="https://qtems.qtsoftwareltd.com/p/EMS-EVT-ORG-qt-global-software-ltd-hanga-pitchfest-2026-registrat-other-8185c4e5c2c447629c0d80cc98c699fa-54249" target="_blank" rel="noopener noreferrer">
                      Apply for event</a>
                  </button>
                </Transition>
              </div>

            </div>
          </div>
        </div>

      </div>

      <!------ section eight ------->
      <div ref="observerElement2">
        <div class="space-y-8 mt-32"> <!-- Reduced spacing from mt-32 to mt-20 -->
          <div class="px-4 mb-8 sm:px-6 md:px-8 lg:px-12" v-if="isVisible2"> <!-- Reduced mb-20 to mb-8 -->
            <div class="relative">
              <!-- Title with sliding and fade-in effect -->
              <transition name="fade-slide-up" appear>
                <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl mb-2">LATEST ON OUR BLOG</h1>
                <!-- Reduced mb-4 to mb-2 -->
              </transition>

              <!-- Text with sliding from left and fade-in effect -->
              <transition name="fade-in" appear>
                <div class="font-gramatika text-base sm:text-lg md:text-2xl text-lightblue mb-4 md:mb-0">
                  <!-- Reduced mb-6 to mb-4 -->
                  <p>Updates and stories from Rwanda’s </p>
                  <p>thriving tech ecosystem.</p>
                </div>
              </transition>

              <!-- Button with a zoom-in effect -->
              <transition name="fade-slide-right" appear>
                <router-link to="/blogs">
                  <button
                    class="bg-tangerine text-white text-xl mt-8 px-8 py-4 hover:bg-orange-500 transition duration-300 w-full sm:w-auto md:absolute md:top-0 md:right-0">
                    <!-- Reduced mt-16 to mt-8 -->
                    Read more <i class="fa fa-chevron-right ml-2" aria-hidden="true"></i>
                  </button>
                </router-link>
              </transition>
            </div>
          </div>

          <div class="mt-8" v-if="isVisible2"> <!-- Removed top margin -->
            <div class="flex flex-col md:flex-row">
              <!-- Cards with sliding up and fade-in effect -->
              <transition name="fade-slide-up" appear>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 p-4 ml-4 sm:ml-12 mr-4 sm:mr-12">
                  <!-- Increased gap-6 to gap-8 -->
                  <div v-for="blog in latestTwoBlogs" :key="blog.id"
                    class="relative overflow-hidden shadow-md cursor-pointer h-[500px]" @click="viewBlog(blog)">
                    <!-- Added fixed height -->
                    <!-- Blog cover image -->
                    <img :src="blog.image" alt="Blog Image" class="w-full h-full object-cover" />
                    <!-- Changed to h-full -->

                    <!-- Blog title and description overlay -->
                    <div class="absolute inset-0 text-white p-6 flex flex-col justify-end"
                      style="background: linear-gradient(to top, rgba(1, 9, 48, 0.76) 0%, rgba(1, 9, 48, 0.76) 30%, rgba(1, 9, 48, 0.2) 70%);">
                      <button
                        class="text-black bg-white absolute top-0 mt-6 font-gramatika text-md sm:text-lg p-2 px-6 w-fit">
                        {{ blog.category }}
                      </button>
                      <h2 class="text-2xl sm:text-4xl font-futura">{{ blog.title }} <span
                          class="text-2xl sm:text-4xl font-futura">{{ blog.episode }}</span></h2>

                      <p class="text-base mt-4 font-gramatika">{{ blog.content.substring(0, 300) }}...</p>
                      <!-- Increased text size and character count -->
                      <div class="flex space-x-4 mt-4 text-base sm:text-lg"> <!-- Increased spacing and text size -->
                        <p class="font-bold font-futura">{{ formatDate(blog.date) }} .</p>
                        <p class="font-bold font-futura">{{ blog.author }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>



      <!--------- section nine ---------->
      <div class="lg:-mb-10" ref="observerElement5">
        <transition name="slide-up" appear v-if="isVisible5">
          <div class="mt-24 lg:mt-32 ml-8 space-x-2">
            <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl"> 2025 NOTABLE SPEAKERS</h1>
          </div>
        </transition>

        <div
          class="relative overflow-x-auto flex  whitespace-nowrap scrollbar-hide mt-16 ml-0 lg:ml-12 -mb-32 lg:-mb-24"
          ref="scrollContainer" style="height: 800px;" @touchstart="handleTouchStart" @touchmove="handleTouchMove">
          <div class="flex" :style="{ width: `${individuals.length * 100}%` }">
            <div v-for="(individual, index) in individuals" :key="index"
              class="relative h-[80vh] w-[60vh] lg:h-[100vh] lg:w-[80vh]">
              <img :src="individual.image" class="w-full h-full object-cover" />
              <div class="absolute inset-0" :style="{ background: individual.gradient }"></div>
              <div class="text-5xl font-futura text-white absolute inset-0 flex items-center justify-center">
                <div class="space-y-4">
                  <transition name="slide-up" appear v-if="isVisible5">
                    <div class="mt-96">
                      <p class="text-center text-4xl">{{ individual.name }}</p>
                    </div>
                  </transition>
                  <transition name="fade-slide-up" appear v-if="isVisible5">
                    <div>
                      <p class="text-white font-gramatika text-2xl text-center" v-html="individual.title"></p>
                    </div>
                  </transition>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>


      <!--------- section 10 -------->
      <div ref="observerElement3">
        <div class="ml-4 mr-4 sm:ml-8 sm:mr-8 lg:ml-8 lg:mr-8" v-if="isVisible3">

          <transition name="fade-slide-up" v-if="isVisible3" appear>

            <div class="mt-32 lg:mt-32 2xl:mt-44 ">
              <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl">
                HANGA ON INSTAGRAM
              </h1>
            </div>

          </transition>
          <div class="mt-8 sm:mt-12">
            <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-2">
              <!-- Column 1 -->
              <transition name="fade-slide-left" v-if="isVisible3" appear>

                <div class="w-full sm:w-1/2 lg:w-1/4 space-y-4">
                  <div class="h-[400px] sm:h-[300px] lg:h-[400px]">
                    <img src="../assets/Hanga-24/home/insta-1.jpg" class="w-full h-full object-cover">
                  </div>
                  <div class="h-[300px] sm:h-[350px] lg:h-[300px]">
                    <img src="../assets/Hanga-24/home/insta-5.jpg" class="w-full h-full object-cover">
                  </div>
                </div>
              </transition>

              <!-- Column 2 -->
              <transition name="fade-slide-left" v-if="isVisible3" appear>

                <div class="w-full sm:w-1/2 lg:w-1/4 space-y-4">
                  <div class="h-[400px] sm:h-[325px] lg:h-[400px]">
                    <img src="../assets/Hanga-24/home/insta-2.jpg " class="w-full h-full object-cover">
                  </div>
                  <div class="h-[200px] sm:h-[150px] lg:h-[200px]">
                    <img src="../assets/Hanga-24/home/insta-6.jpg" class="w-full h-full object-cover">
                  </div>
                </div>
              </transition>
              <!-- Column 3 -->
              <transition name="fade-slide-right" v-if="isVisible3" appear>

                <div class="w-full sm:w-1/2 lg:w-1/4 space-y-4">
                  <div class="h-[400px] sm:h-[425px] lg:h-[400px]">
                    <img src="../assets/Hanga-24/home/insta-7.jpg" class="w-full h-full object-cover">
                  </div>
                  <div class="h-[300px] sm:h-[350px] lg:h-[300px]">
                    <img src="../assets/Hanga-24/home/pitch-at.jpg" class="w-full h-full object-cover">
                  </div>
                </div>
              </transition>

              <!-- Column 4 -->
              <transition name="fade-slide-right" v-if="isVisible3" appear>

                <div class="w-full sm:w-1/2 lg:w-1/4 space-y-4">
                  <div class="h-[300px] sm:h-[225px] lg:h-[300px]">
                    <img src="../assets/Hanga-24/home/insta-4.jpg" class="w-full h-full object-cover">
                  </div>
                  <div class="h-[300px] sm:h-[250px] lg:h-[300px]">
                    <img src="../assets/Hanga-24/home/dont-misss.jpg" class="w-full h-full object-cover">
                  </div>
                </div>
              </transition>
            </div>
          </div>

        </div>
      </div>

      <!-----section 11------>
      <div ref="observerElement4">

        <div class="mt-24 flex items-center justify-center ">
          <transition name="fade-slide-up" appear v-if="isVisible4">
            <img src="../assets/Frame 320.png">
          </transition>

        </div>
      </div>

      <ScrollButton />

      <NewsLetter />

      <FooterPage />
    </div>
  </div>
</template>

<script>
import client from '../contentful';
import NavBar from '@/components/Navbar.vue';
import FooterPage from '@/components/footerPage.vue';
import NewsLetter from '@/components/NewsLetter.vue';
import ScrollButton from '@/components/scrollButton.vue';

export default {
  name: 'HomePage',
  components: {
    NavBar,
    FooterPage,
    NewsLetter,
    ScrollButton,
  },


  data() {
    return {
      blogs: [], // To store all blogs from Contentful
      selectedCategory: 'all', // Default selected category
      showVideo: false,
      activeSpeaker: null,


      heroText: [
        'CELEBRATING 6 YEARS',
        'OF IGNITING INNOVATION',
        'IN RWANDA'
      ],
      individuals: [
        {
          name: 'HON.PAULA INGABIRE',
          title: 'Minister of MINICT and<br>Innovation',
          image: require('@/assets/speaker-1.jpg'),
          gradient: 'linear-gradient(to bottom, rgba(1, 9, 48, 0.02) 0%, rgba(1, 9, 48, 0.15) 50%, rgba(1, 9, 48, 0.9) 100%)'
        },
        {
          name: 'HON.YVES IRADUKUNDA',
          title: ' Minister of State',
          image: require('@/assets/speaker-3.jpg'),
          gradient: 'linear-gradient(to bottom, rgba(1, 9, 28, 0.02) 0%, rgba(1, 9, 28, 0.15) 30%, rgba(1, 9, 28, 0.8) 100%)'
        },
        {
          name: 'MS.AHUNNA EZIAKONWA',
          title: 'United Nations Assistant <br> Secretary General ',
          image: require('@/assets/speaker-2.jpg'),
          gradient: 'linear-gradient(to bottom, rgba(1, 9, 28, 0.02) 0%, rgba(1, 9, 28, 0.15) 30%, rgba(1, 9, 28, 0.8) 100%)'
        }
      ],



      startX: 0,
      isVisible: false,
      isVisible1: false,
      isVisible2: false,
      isVisible3: false,
      isVisible4: false,
      isVisible5: false,
      isVisible6: false,



      statsItems: [
        { image: require('@/assets/Component 1.png'), finalValue: 200, currentValue: 0, suffix: '+', description: 'Startups' },
        { image: require('@/assets/Component 1 (1).png'), finalValue: 15000, currentValue: 0, suffix: '+', description: 'Attendees' },
        { image: require('@/assets/Component 1 (2).png'), finalValue: 600, currentValue: 0, suffix: 'MRWF', description: 'Invested in tech startups' },
      ],

      startups: [

        { startup: 'RE-BANATEX ', name: 'Jonathan Shauri Kalibatha', image: require('../assets/banatex.jpg') },
        { startup: 'NEEM', name: 'Prisca Nikuze', image: require('../assets/neem.jpg') },
        { startup: 'NABSIL ', name: 'Nathanael Dereje Mengistu', image: require('../assets/nabsil.jpg') },
        { startup: 'AMBUCYCLE ', name: 'Loza Admassu', image: require('../assets/ambucycle.jpg') },
        { startup: 'INGOGA ', name: 'Patrick Ngoga', image: require('../assets/ingoga.jpg') },

      ]
    };
  },

  computed: {
    latestTwoBlogs() {
      return [...this.blogs]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 2);
    },

    filteredStartups() {
      return this.startups.filter(startup => {
        const startupMatch = startup.name;

        return startupMatch;
      });
    },

    filteredBlogs() {
      // Filter by category if not 'all'
      let filtered = this.blogs;
      if (this.selectedCategory !== 'all') {
        filtered = filtered.filter(blog => blog.category === this.selectedCategory);
      }

      // Sort by date (newest first) and limit to 30
      return filtered;
      // .sort((a, b) => new Date(b.date) - new Date(a.date))
      // .slice(0, 30);
    }

  },

  async created() {
    try {
      const response = await client.getEntries({
        content_type: "blogPost",
        order: '-fields.date', // Get newest first from Contentful
        limit: 30 // Only fetch 30 most recent initially
      });

      this.blogs = response.items
        .filter((item) => item.fields)
        .map((item) => ({
          id: item.sys.id,
          date: item.fields.date || new Date().toISOString(),
          category: item.fields.category || 'Uncategorized',
          author: item.fields.author || 'Unknown Author',
          episode: item.fields.episode || '',
          title: item.fields.title || "Untitled",
          image: item.fields.blogImage
            ? `https:${item.fields.blogImage.fields.file.url}`
            : require('@/assets/faqbg.jpg'),
          content: item.fields.blogDesc || "No description available.",
        }));
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  },

  mounted() {
    this.initScrollAnimations();
    this.initCountUpAnimation();
    this.initPitchAnimations();
    this.initiativeAnimations();
    this.missoutAnimations();
    this.blogAnimations();
    this.galleryAnimations();
    this.iconsAnimations();
    this.notableAnimations();
    this.leapAnimations();



  },

  methods: {
    viewBlog(blog) {
      this.$router.push({ name: 'BlogDetails', params: { id: blog.id } });
    },
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    },

    handleTouchStart(event) {
      this.startX = event.touches[0].clientX;
    },
    handleTouchMove(event) {
      const distance = this.startX - event.touches[0].clientX;
      this.$refs.scrollContainer.scrollLeft += distance;
      this.startX = event.touches[0].clientX;
    },
    initScrollAnimations() {
      const fadeElements = document.querySelectorAll('.fade-in');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      }, { threshold: 0.1 });

      fadeElements.forEach(el => observer.observe(el));
    },
    initCountUpAnimation() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateValue(entry.target, 0, parseInt(entry.target.dataset.value), 2000);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      this.$refs.countUp.forEach((el, index) => {
        el.dataset.value = this.statsItems[index].finalValue;
        observer.observe(el);
      });
    },
    animateValue(obj, start, end, duration) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        obj.innerHTML = currentValue;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    },
    initPitchAnimations() {
      const fadeElements = document.querySelectorAll('.fade-in');
      const slideElements = document.querySelectorAll('.slide-in-right');

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('fade-in')) {
              entry.target.classList.add('fade-in-visible');
            }
            if (entry.target.classList.contains('fade-in')) {
              entry.target.classList.add('slide-in-visible');
            }

          }
        });
      }, { threshold: 0.1 });

      fadeElements.forEach(el => observer.observe(el));
      slideElements.forEach(el => observer.observe(el));
    },

    initiativeAnimations() {

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true;
          }
        });
      });

      observer.observe(this.$refs.observerElement);
    },
    missoutAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible1 = true;
          }
        });
      });

      observer.observe(this.$refs.observerElement1);
    },

    blogAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible2 = true;
          }
        });
      }, {
        threshold: 0.5
      });

      observer.observe(this.$refs.observerElement2);
    },

    galleryAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible3 = true;
          }
        });
      }, {
        threshold: 0.5
      });

      observer.observe(this.$refs.observerElement3);
    },

    iconsAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible4 = true;
          }
        });
      }, {
        threshold: 0.5
      });

      observer.observe(this.$refs.observerElement4);
    },

    notableAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible5 = true;
          }
        });
      }, {
        threshold: 0.5
      });

      observer.observe(this.$refs.observerElement5);
    },

    leapAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible6 = true;
          }
        });
      }, {
        threshold: 0.5
      });

      observer.observe(this.$refs.observerElement6);
    },






  },


}
</script>

<style>
.scrollbar-hide {
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}



.hero-text {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;
}

.hero-button {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;
  animation-delay: 1.5s;
}

.hero-image {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease forwards;
  animation-delay: 2s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}



.button-hover:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}


@keyframes scroll {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-50%);
  }


}

.fade-in {
  opacity: 0;
  transition: opacity 1.2s ease-in-out;
}

.fade-in-visible {
  opacity: 1;
}

.slide-up-enter-active,
.slide-left-enter-active,
.slide-right-enter-active {
  transition: all 0.7s ease-out;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(50px);
}

.slide-up-enter-to {
  opacity: 1;
  transform: translateY(0);
  /* Ensure Y-axis is reset to 0 */
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(-50px);
}

.slide-left-enter-to {
  opacity: 1;
  transform: translateX(0);
  /* Reset X-axis */
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-right-enter-to {
  opacity: 1;
  transform: translateX(0);
  /* Reset X-axis */
}

/* General Fade */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease-in-out;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active in <2.1.8 */
  {
  opacity: 0;
}

/* Fade and Slide Up */
.fade-slide-up-enter-active {
  transition: all 1s cubic-bezier(0.42, 0, 0.58, 1);
}

.fade-slide-up-enter-from {
  opacity: 0;
  transform: translateY(80px);
}

.fade-slide-up-enter-to {
  opacity: 1;
  transform: translateY(0);
}

/* Fade and Slide Left */
.fade-slide-left-enter-active {
  transition: all 1s cubic-bezier(0.42, 0, 0.58, 1);
  /* Even slower and more natural */
}

.fade-slide-left-enter-from {
  opacity: 0;
  transform: translateX(-80px);
}

.fade-slide-left-enter-to {
  opacity: 1;
  transform: translateX(0);
}

/* Fade and Slide Right */
.fade-slide-right-enter-active {
  transition: all 1s cubic-bezier(0.42, 0, 0.58, 1);
  /* Even slower and more natural */
}

.fade-slide-right-enter-from {
  opacity: 0;
  transform: translateX(80px);
}

.fade-slide-right-enter-to {
  opacity: 1;
  transform: translateX(0);
}

/* Zoom In */
.zoom-enter-active {
  transition: all 0.7s ease;
}

.zoom-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.zoom-enter-to {
  opacity: 1;
  transform: scale(1);
}

.fade-slide-up-enter-active,
.fade-slide-up-leave-active {
  transition: opacity 1.1s ease-in-out, transform 1.1s ease-in-out;
}

.fade-slide-up-enter-from {
  opacity: 0;
  transform: translateY(50px);
}

.fade-slide-up-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.fade-slide-up-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.fade-slide-up-leave-to {
  opacity: 0;
  transform: translateY(80px);
}
</style>
