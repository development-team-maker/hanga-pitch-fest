<template>
  <div class="overflow-hidden">
    <div class="min-h-screen">

      <!-- next section -->

      <div class="flex flex-col md:flex-row " ref="observerElement">
        <!-- Left Section with Main Image and Text -->
        <div class="w-full md:w-2/3 mb-4 md:mb-0 px-4">
          <transition name="fade-slide-up" appear v-if="isVisible">
            <img src="../assets/Hanga-24/network/pitch-1.jpg" alt="Students" class="w-full h-auto  " ref="leftContent">
          </transition>

          <transition name="fade-slide-up" appear v-if="isVisible">
            <div>
              <p class="font-gramatika mt-12 text-darknavy text-lg sm:text-xl " ref="text1">
                The largest in-person technology event in Rwanda designed to ignite &
                inspire innovation, Hanga Pitchfest is returning for its fifth edition.</p>
              <button class="mr-8 mt-8 py-4 px-12 font-gramatika bg-tangerine text-white button-hover" ref="button">
                <a href="https://hanga.acceleratorapp.co/application/new?program=hanga-pitchfest-2025" target="_blank">
                  Pitch at hanga <i class="fa fa-chevron-right" aria-hidden="true"></i>
                </a>
              </button>
            </div>
          </transition>
        </div>


        <!-- Right Side with Vertically Stacked Images -->
        <transition name="fade-slide-right" appear v-if="isVisible">
          <div class="w-full md:w-1/3 space-y-4 px-4 lg:mr-12 sm:mr-0">
            <img src="../assets/Hanga-24/network/pitch-2.jpg" alt="Speaker" class="w-full h-auto " ref="image1">
            <img src="../assets/Hanga-24/network/judges.jpg" alt="Audience" class="w-full h-auto " ref="image2">
          </div>
        </transition>
      </div>

      <!-- benefits section -->
      <div
        class="flex flex-wrap justify-center  lg:mr-4 sm:mr-0 lg:justify-between gap-y-20 gap-x-8 lg:gap-x-20  px-4 lg:px-10 mt-24 lg:mt-48">
        <div class="w-full sm:w-1/2 lg:w-1/4 fade-in space-y-4 text-center lg:text-left" ref="item1">
          <img src="../assets/1line.png" class="max-w-[150px] sm:max-w-[180px] lg:max-w-[200px] mx-auto lg:mx-0">
          <hr class="border-t border-gray-300">
          <div class="space-y-2">
            <p class="font-rockinsoda text-5xl text-navy">GET FUNDING</p>

            <p class="text-lightblue  text-lg font-gramatika mt-4 text-justify">At Hanga, you will secure
              the essential funding you need
              to elevate your startup and turn your innovative ideas into reality.</p>


          </div>

        </div>

        <div class="w-full sm:w-1/2 lg:w-1/4 fade-in space-y-4 text-center lg:text-left" ref="item2">
          <img src="../assets/2line.png" class="max-w-[150px] sm:max-w-[180px] lg:max-w-[200px] mx-auto lg:mx-0">
          <hr class="border-t border-gray-300">
          <div class="space-y-2">
            <p class="font-rockinsoda text-5xl text-navy">NETWORK</p>

            <p class="text-lightblue text-lg font-gramatika mt-4">Join Hanga to network with industry giants,
              potential investors, and like-minded entrepreneurs for collaboration and growth</p>

          </div>
        </div>

        <div class="w-full sm:w-1/2 lg:w-1/3 fade-in space-y-4 text-center lg:text-left" ref="item3">
          <img src="../assets/3line.png" class="max-w-[150px] sm:max-w-[180px] lg:max-w-[200px] mx-auto lg:mx-0">
          <hr class="border-t border-gray-300">
          <div class="space-y-2 ">
            <p class="font-rockinsoda text-5xl text-navy">ACCESS MENTORS</p>


            <p class="text-lightblue text-lg font-gramatika">Tap into Hanga’s mentorship pool.
              Learn from the best to
              hone your business strategies and achieve lasting success.</p>

          </div>
        </div>
      </div>



      <!-- section 3 -->
      <div ref="observerElement1">

        <transition name="fade-slide-right" appear v-if="isVisible1">
        </transition>

      </div>


      <!-- past winners-->

      <div class=" relative mt-96 lg:mt-60 2xl:mt-24">

        <div ref="observerElement2">
          <transition name="fade-slide-up" appear v-if="isVisible2">
            <div>
              <p class="text-navy font-rockinsoda text-5xl ml-12  "> Past winners </p>

              <select v-model="selectedYear"
                class=" float-right mr-20 w-30 bg-white ring-1 ring-lightTangerine outline-none p-2 px-4">

                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>

              </select>
            </div>
          </transition>





          <!-- Year Dropdown -9-->
          <div class="relative overflow-x-auto flex  whitespace-nowrap scrollbar-hide mt-16 ml-0 -mb-44 "
            ref="scrollContainer" style="height: 800px;" @touchstart="handleTouchStart" @touchmove="handleTouchMove">
            <div v-for="winner in filteredWinners" :key="winner.name"
              class="relative h-[550px] w-[400px] flex-shrink-0  " :class="winner.class">
              <transition name="zoom" appear>
                <img :src="winner.image" class="absolute inset-0 w-full h-full object-cover object-center">
              </transition>
              <div class="absolute inset-0"
                style="background: linear-gradient(to bottom, rgba(1, 9, 48, 0.05) 0%, rgba(1, 9, 48, 0.2) 50%, rgba(1, 9, 48, 0.8) 100%);">
              </div>
              <div class="text-4xl font-rockinsoda text-white absolute inset-0 flex items-center justify-center">
                <div class="space-y-4 ">
                  <div class=" mt-80">
                    <p class="text-center">
                      {{ winner.startup }}
                    </p>
                  </div>

                  <div class="">
                    <p class="text-white font-gramatika text-xl text-center">{{ winner.name }} </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>


      <!-- hall of fame -->
      <div class="mt-24 sm:mt-32 bg-cover h-full"
        :style="{ backgroundImage: `url(${require('@/assets/notched.svg')})` }">
        <div className="container mx-auto mb-20  px-4 py-8 md:py-16">
          <h2 className="text-3xl md:text-4xl mt-10 text-white font-rockinsoda mb-8">HANGA HALL OF FAME</h2>

          <div class="slide-up space-y-8" ref="texty">

            <div className="space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
                <img src="../assets/2024-startups/2024-startups/Sinc.png"
                  className=" w-[12vh] h-[10vh] lg:w-[10vh] lg:h-[10vh]" />
                <img src="../assets/2024-startups/2024-startups/Clenville.png"
                  className=" w-[12vh] h-[10vh] lg:w-[10vh] lg:h-[10vh]" />
                <img src="../assets/2024-startups/2024-startups/Afyawave.png"
                  className="w-[12vh] h-[10vh] lg:w-[15vh] lg:h-[10vh]" />
                <img src="../assets/2024-startups/2024-startups/Lifeline.png"
                  className="w-[12vh] h-[10vh] lg:w-[10vh] lg:h-[10vh]" />
                <img src="../assets/2024-startups/2024-startups/Geuza.png"
                  className="w-[12vh] h-[10vh] lg:w-[10vh] lg:h-[10vh]" />
              </div>
              <hr className="border-lineColor border-t-2" />
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
                <img src="../assets/2023/loopa.svg" alt="Loopa"
                  className=" w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20vh]" />
                <img src="../assets/2023/hova.svg" alt="Hova" className=" w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20vh]" />
                <img src="../assets/2022/umurava.svg" alt="Umurava"
                  className="w-[20vh] h-[20vh] lg:w-[25vh] lg:h-[25vh]" />
                <img src="../assets/2023/medixr.svg" alt="MedixR"
                  className=" w-[20vh] h-[20vh] lg:w-[20vh] lg:h-[20vh]" />
                <img src="../assets/2023/dope.svg" alt="Dope" className="w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20vh]" />
              </div>
              <hr className="border-lineColor border-t-2" />
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
                <img src="../assets/2022/lifesten.svg" alt="Lifesten"
                  className="w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20v]" />
                <img src="../assets/2022/paying-tone.svg" alt="Paying Tone"
                  className="w-[15vh] h-[15vh]  lg:w-[20vh] lg:h-[20v]" />
                <img src="../assets/2022/school-nest.svg" alt="School Nest"
                  className="w-[15vh] h-[15vh] lg:w-[30vh] lg:h-[30v]" />
                <img src="../assets/2022/huza.svg" alt="Huza" className="w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20v]" />
                <img src="../assets/2022/mukika.svg" alt="Mukika"
                  className="w-[15vh] h-[15vh] lg:w-[20vh] lg:h-[20v]" />
              </div>
              <hr className="border-lineColor border-t-2" />
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-12 items-center">
                <img src="../assets/2021/afroduino.svg" alt="Afroduino"
                  cclassName=" w-[35vh] h-[35vh] lg:w-[45vh] lg:h-[45v]" />
                <img src="../assets/2021/second-life-storage.svg" alt="Second Life Storage"
                  className=" w-[25vh] h-[25vh] lg:w-[30vh] lg:h-[30v]" />
                <img src="../assets/2021/bag.svg" alt="Bag" className="w-[12vh] h-[12vh] lg:w-[12vh] lg:h-[12v]" />
                <img src="../assets/2021/karisimbi.svg" alt="Karisimbi"
                  className="w-[25vh] h-[25vh] lg:w-[30vh] lg:h-[30v]" />
                <img src="../assets/2021/hova 2.png" alt="Hova 2"
                  className="w-[15vh] h-[15vh] lg:w-[12vh] lg:h-[12vh]" />
              </div>
            </div>
          </div>
        </div>
      </div>


      <!--fourth section -->
      <FilteredStarups />

<div class="ml-4 md:ml-12 mt-12 md:mt-32">
    <div class="mt-8 md:mt-12 md:ml-16 overflow-hidden relative">
      <!-- Carousel Container -->
      <div ref="quotesWrapper" class="flex transition-transform duration-500 ease-in-out">
        
         <!-- Quote 1 -->
        <div class="w-full flex-shrink-0 px-4">
          <div class="flex flex-col md:flex-row md:space-x-32">
            <div class="md:w-1/3 p-6">
              <span class="font-rockinsoda text-tangerine text-5xl md:text-7xl">"</span>
              <p class="text-navy text-2xl md:text-2xl font-gramatika font-bold -mt-6 md:-mt-8">
              Like any other startup, we face challenges. But the exposure, network, and skills you gain through Hanga Pitchfest really prepare 
              you for the next step—especially when it comes to starting your fundraising journey.
              </p>
              <div class="flex items-center mt-8">
                <hr class="w-8 md:w-12 border-2 border-navy mr-2">
                <p class="font-rockinsoda text-navy text-xl md:text-2xl">Cedrick Mupenzi, Sinc</p>
              </div>
            </div>
            <div class="md:w-1/2 flex items-center justify-center">
              <img src="../assets/sinc.png" class="max-h-[300px] md:max-h-[500px]">
            </div>
          </div>
        </div>
        
        <!-- Quote 2 -->
        <div class="w-full flex-shrink-0 px-4">
          <div class="flex flex-col md:flex-row md:space-x-32">
            <div class="md:w-1/3 p-6">
              <span class="font-rockinsoda text-tangerine text-5xl md:text-7xl">"</span>
              <p class="text-navy text-2xl md:text-2xl font-gramatika font-bold -mt-6 md:-mt-8">
               One of the main challenges we had was being able to scale our production. Especially after winning Hanga Pitchfest—this is 
               just a door, a small door that's propelling us to actually do it quickly. We’ve always had quality, but now the focus is 
               on producing at scale and making it affordable for the people who need it most.
              </p>
              <div class="flex items-center mt-8">
                <hr class="w-8 md:w-12 border-2 border-navy mr-2">
                <p class="font-rockinsoda text-navy text-xl md:text-2xl">Cynthia, Loopa</p>
              </div>
            </div>
            <div class="md:w-1/2 flex items-center justify-center">
              <img src="../assets/looopaa.png" class="max-h-[300px] md:max-h-[500px]">
            </div>
          </div>
        </div>


         <!-- Quote 3 -->
        <div class="w-full flex-shrink-0 px-4">
          <div class="flex flex-col md:flex-row md:space-x-32">
            <div class="md:w-1/3 p-6">
              <span class="font-rockinsoda text-tangerine text-5xl md:text-7xl">"</span>
              <p class="text-navy text-2xl md:text-2xl font-gramatika font-bold -mt-6 md:-mt-8">
              Winning Hanga Pitchfest has been a game-changer for Lifesten Health.It propelled us into the spotlight and opened doors to 
                investors and esteemed clients, who were captivated by the impact that we could create together.
              </p>
              <div class="flex items-center mt-8">
                <hr class="w-8 md:w-12 border-2 border-navy mr-2">
                <p class="font-rockinsoda text-navy text-xl md:text-2xl">Peace Ndoli, Lifesten Health</p>
              </div>
            </div>
            <div class="md:w-1/2 flex items-center justify-center">
              <img src="../assets/lifestennn.png" class="max-h-[300px] md:max-h-[500px]">
            </div>
          </div>
        </div>


        <!-- Quote 4 -->
        <div class="w-full flex-shrink-0 px-4">
          <div class="flex flex-col md:flex-row">
            <div class="md:w-1/3 p-6">
              <span class="font-rockinsoda text-tangerine text-5xl md:text-7xl">"</span>
              <p class="text-navy text-2xl md:text-2xl
               font-gramatika font-bold -mt-6 md:-mt-8">
                After Hanga Pitch Fest, we no longer work in the same way we used to. We have been enrolled in different training and have since 
                improved the quality and appearance of our products. We still make lighting and Bluetooth players but with high quality.
              </p>
              <div class="flex items-center mt-4">
                <hr class="w-8 md:w-12 border-2 border-navy mr-2">
                <p class="font-rockinsoda text-navy text-lg md:text-xl">Diane Cyuzuzo, Afriduino</p>
              </div>
            </div>
            <div class="md:w-1/2 flex items-center justify-center">
              <img src="../assets/Group 41.svg" class="max-h-[300px] md:max-h-[500px]">
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex justify-between mt-8 px-4 mt:mr-8">
        <button @click="prevQuote" class="border-2 rounded-full p-3 bg-white text-navy hover:bg-navy hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button @click="nextQuote" class="border-2 rounded-full p-3 bg-white text-navy hover:bg-navy hover:text-white mr-16">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>

      <!-- Responsive Section -->

      <div
        class="flex flex-col lg:flex-row mt-16 lg:mt-44  space-y-8 lg:space-y-0 lg:space-x-16 px-6 lg:px-12 w-full mb-16"
        ref="observerElement3">

        <div class="w-full lg:w-1/2 mt-16 lg:mt-16 2xl:mt-72">
          <transition name="fade-slide-up" appear v-if="isVisible3">

          </transition>

          <transition name="fade-slide-left" appear v-if="isVisible3">

          </transition>
        </div>

        <transition name="fade-slide-left" appear v-if="isVisible3">

        </transition>
      </div>

      <scrollButton />

    </div>
  </div>
</template>


<script>
import scrollButton from '@/components/scrollButton.vue';
import FilteredStarups from '@/components/FilteredStarups.vue';

export default {
  name: "PitchHanga",
  components: {
    scrollButton,
    FilteredStarups
  },

  data() {

    return {
      winners: [
        { year: 2022, startup: "HUUZA", name: "Finalist", class: "bg-gray-300", image: require('../assets/2022wina/HUUZA.png') },
        { year: 2022, startup: "LIFESTEN", name: "Finalist", class: "bg-gray-100", image: require('../assets/2022wina/lifesten.png') },
        { year: 2022, startup: "MULIKA FARM", name: "Finalist", class: "bg-gray-300", image: require('../assets/2022wina/MULIKA FARM.png') },
        { year: 2022, startup: "PAYINGTONE", name: "Finalist", class: "bg-gray-100", image: require('../assets/2022wina/payingtone.png') },
        { year: 2022, startup: "SCHOOLNEST", name: "Finalist", class: "bg-gray-300", image: require('../assets/2022wina/schoolnest.png') },

        { year: 2023, startup: "LOOPA", name: "Finalist", class: "bg-gray-100", image: require('../assets/2023wina/LOOPA1.png') },
        { year: 2023, startup: "DOPE", name: "Finalist", class: "bg-gray-300", image: require('../assets/2023wina/DOPE.png') },
        { year: 2023, startup: "UMURAVA", name: "Finalist", class: "bg-gray-100  ", image: require('../assets/2023wina/Umurava.png') },
        { year: 2023, startup: "HOVA AI", name: "Finalist", class: "bg-gray-300", image: require('../assets/2023wina/Hova AI.png') },
        { year: 2023, startup: "MEDIXR", name: "Finalist", class: "bg-gray-100", image: require('../assets/2023wina/MediXR.png') },

        { year: 2024, startup: 'SINC TODAY ', name: 'Finalist', class: "bg-gray-300   ", image: require('../assets/2023wina/sinc-today.jpg') },
        { year: 2024, startup: 'AFYA WAVE', name: 'Finalist', class: "bg-gray-100 ", image: require('../assets/2023wina/Afyawave.jpg') },
        { year: 2024, startup: 'CLENVILLE ', name: 'Finalist', class: "bg-gray-300", image: require('../assets/2023wina/clenville.jpg') },
        { year: 2024, startup: 'GEUZA ', name: 'Finalist', class: "bg-gray-100 ", image: require('../assets/2023wina/Geuza.jpg') },
        { year: 2024, startup: 'LIFELINE ', name: 'Finalist', class: "bg-gray-300 ", image: require('../assets/2023wina/lifeline.jpg') },




      ],
      selectedYear: '2024',
      baseText: [
        'READY TO PITCH YOUR ',
        'TECH-ENABLED IDEA?'
      ],

      currentQuote: 0,
      totalQuotes: 3,
      isVisible: false,
      isVisible1: false,
      isVisible2: false,
      isVisible3: false,

    };

  },

  computed: {

    filteredWinners() {
      return this.winners.filter(winner => {
        const yearMatch = !this.selectedYear || winner.year == this.selectedYear;


        return yearMatch;
      });
    }

  },

  mounted() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up-visible');
          entry.target.classList.add('zoom-in-visible');
          entry.target.classList.add('fade-in-visible');

        }
      })
    });

    // Observe all elements with the zoom-in class
    const elements = this.$refs;
    for (let key in elements) {
      if (elements[key]) {
        observer.observe(elements[key]);
      }
    }

    const handleMouseMove = (event) => {
      if (event.buttons) {
        this.$refs.scrollContainer.scrollLeft -= event.movementX;
      }
    };

    this.$refs.scrollContainer.addEventListener('mousemove', handleMouseMove);

    // Cleanup
    this.$refs.scrollContainer.addEventListener('mouseleave', () => {
      this.$refs.scrollContainer.removeEventListener('mousemove', handleMouseMove);
    });

    this.initiativeAnimations();
    this.missoutAnimations();
    this.blogAnimations();
    this.galleryAnimations();

  },

  methods: {
    nextQuote() {
      this.currentQuote = (this.currentQuote + 1) % this.totalQuotes;
      this.updateCarousel();
    },
    
    prevQuote() {
      this.currentQuote = (this.currentQuote - 1 + this.totalQuotes) % this.totalQuotes;
      this.updateCarousel();
    },
    
    updateCarousel() {
      const wrapper = this.$refs.quotesWrapper;
      if (wrapper) {
        wrapper.style.transform = `translateX(-${this.currentQuote * 100}%)`;
      }
    },

    handleTouchStart(event) {
      this.startX = event.touches[0].clientX;
    },
    handleTouchMove(event) {
      const distance = this.startX - event.touches[0].clientX;
      this.$refs.scrollContainer.scrollLeft += distance;
      this.startX = event.touches[0].clientX;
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


  },

  beforeUnmount() {
    this.$refs.scrollContainer.removeEventListener('mousemove', this.handleMouseMove);
  }




}
</script>

<style>
.slide-up {
  transform: translateY(20px);
  opacity: 0;
  transition: all 2s ease-in-out;
}

.slide-up-visible {
  transform: translateY(0);
  opacity: 1;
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
  transform: translateY(50px);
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
