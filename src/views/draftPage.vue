    <template>
      <div class="">
        <div class="w-full mt-28 ml-0 md:ml-6  ">


          <div class="flex flex-col md:flex-row " ref="observerElement">
            <!-- Left Section with Main Image and Text -->
            <div class="w-full md:w-2/3 mb-4 md:mb-0 px-4">
              <transition name="fade-slide-up" appear v-if="isVisible" >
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

        </div>

        <!-- third section -->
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


        <!--fourth section -->
        <FilteredStarups />

        <!-- fith section -->
        <div class="relative h-auto min-h-[600px]">
          <div class="mt-10 py-16 sm:mt-32 bg-cover h-full"
            :style="{ backgroundImage: `url(${require('@/assets/notched.svg')})` }">
            <div class="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:justify-between">
              <!-- Text Section -->
              <div
                class="space-y-8 sm:space-y-10 lg:space-y-16 mt-20 sm:mt-32 lg:mt-26 ml-4 sm:ml-8 md:ml-6 p-4 sm:p-6 md:p-8 w-full lg:w-7/12 text-left">
                <div class="slide-up" ref="texty">
                  <h2
                    class="text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 3xl:text-8xl text-white font-rockinsoda mb-4">
                    JOIN OUR STARTUP
                  </h2>
                  <h2
                    class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-7xl 3xl:text-8xl text-white font-rockinsoda mb-4">
                    NETWORK
                  </h2>
                </div>
                <div class="slide-up" ref="texts">
                  <img src="../assets/Group 63.svg" class="mt-28 slide-up" ref="textis">
                </div>

              </div>
              <!-- Image Section -->
              <div
                class="text-white mt-32 p-4 sm:p-6 md:p-8  lg:justify-end lg:flex-shrink-0 w-full lg:w-auto lg:max-w-[40%] flex justify-center">
                <div class="">
                  <p class="text-2xl mb-1 w-[80vh] text-white text-2xl font-gramatika">
                    The largest in-person technology event in Rwanda designed to ignite & inspire innovation.
                    The largest in-person technology event in Rwanda designed to ignite & inspire innovation.
                  </p>

                  <button class="bg-tangerine text-white text-xl py-4 mt-12 px-8 hover:bg-orange-500 slide-up button-hover "
                    ref="button3">
                    <a href="https://hanga.acceleratorapp.co/application/new?program=hanga-pitchfest-2025" target="_blank">
                    Pitch at hanga <i class="fa fa-chevron-right h-2 w-2" aria-hidden="true"></i>
                  </a>

                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>

        <!-- Quote Carousel Section -->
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
        
      </div>


    </template>


<script>
import FilteredStarups from '@/components/FilteredStarups.vue';

export default {
  name: "StartupsPage",
  components: {
    FilteredStarups
  },

  data() {
    return {
      currentQuote: 0,
      totalQuotes: 3,
      isVisible: false,
      isVisible2: false,
      isVisible3: false,
    }
  },

  mounted() {
    this.updateCarousel();
    window.addEventListener('resize', this.updateCarousel);
    
    this.setupIntersectionObserver();
    
    const targetId = this.$route.hash.substring(1);
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    this.initiativeAnimations();
  },
  
  beforeUnmount() {
    window.removeEventListener('resize', this.updateCarousel);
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

    initiativeAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true;
          }
        });
      });

      if (this.$refs.observerElement) {
        observer.observe(this.$refs.observerElement);
      }
    },

    setupIntersectionObserver() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('slide-up-visible');
            entry.target.classList.add('zoom-in-visible');
            entry.target.classList.add('fade-in-visible');
          }
        });
      });

      // Observe all elements with refs
      for (let key in this.$refs) {
        if (this.$refs[key]) {
          if (this.$refs[key].$el) {
            observer.observe(this.$refs[key].$el);
          } else {
            observer.observe(this.$refs[key]);
          }
        }
      }

      // Observe specific items
      const items = [this.$refs.item1, this.$refs.item2, this.$refs.item3];
      items.forEach(item => {
        if (item) observer.observe(item);
      });
    }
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

.zoom-in {
  transform: scale(0.95);
  opacity: 0;
  transition: transform 1s ease-in-out, opacity 0.90s ease-in-out;
}

.zoom-in-visible {
  transform: scale(1);
  opacity: 1;
}

.button-hover {
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.button-hover:hover {
  transform: scale(1.05);
}

.fade-in {
  opacity: 0;
  transition: opacity 1s ease-in-out;
}

.fade-in-visible {
  opacity: 1;
}

.fade-in:nth-child(1) {
  transition-delay: 0.3s;
}

.fade-in:nth-child(2) {
  transition-delay: 0.6s;
}

.fade-in:nth-child(3) {
  transition-delay: 0.9s;
}

/* Transition animations */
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

.fade-slide-right-enter-active {
  transition: all 1s cubic-bezier(0.42, 0, 0.58, 1);
}

.fade-slide-right-enter-from {
  opacity: 0;
  transform: translateX(80px);
}

.fade-slide-right-enter-to {
  opacity: 1;
  transform: translateX(0);
}

.quotes-container {
  scrollbar-width: none; /* Hide scrollbar for Firefox */
}
.quotes-container::-webkit-scrollbar {
  display: none; /* Hide scrollbar for Chrome/Safari */
}

.overflow-hidden {
  overflow: hidden;
}
.transition-transform {
  transition-property: transform;
}
.duration-500 {
  transition-duration: 500ms;
}
.ease-in-out {
  transition-timing-function: ease-in-out;
}
</style>