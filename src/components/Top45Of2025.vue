<template>
    <div class="sm:ml-2 lg:ml-12" ref="observerElement">
        <transition name="slide-up" appear v-if="isVisible">

            <h1 class="font-futura text-navy text-4xl sm:text-5xl md:text-7xl mt-32 ">2025 TOP 10 SELECTED STARTUPS </h1>

        </transition>

        <div class="grid grid-cols-2 mr-4 ml-4 lg:ml-0 lg:mr-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-12">
            <ul v-for="startup in startups" :key="startup.name" class="border border-lightTangerine p-4 h-[36vh]">
                <div class="items-center justify-center">
                    <transition name="fade-slide-right" appear v-if="isVisible">
                        <img :src="startup.icon" alt=" No Logo" class="w-full h-12 mt-6  mb-4" />
                    </transition>
                    <transition name="fade-slide-right" appear v-if="isVisible">
                        <h1 class="text-center font-futura text-navy text-2xl mt-4">{{ startup.name }}</h1>
                    </transition>
                    <transition name="fade-slide-right" appear v-if="isVisible">
                        <h3 class="text-center font-gramatika text-navy text-md">{{ startup.category }}
                        </h3>
                    </transition>
                </div>
            </ul>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Top45Of2025',
    data() {
        return {
            startups: [
                              
          
            { name: 'AMBUCYCLE LTD', category: 'Health', icon: require('../assets/icons/health.svg') },  
            { name: 'BAHO NURSEBOT', category: 'Health', icon: require('../assets/icons/health.svg') },
            { name: 'BAZA ANALYTICS', category: 'Digital', icon: require('../assets/icons/digital.svg') },
            { name: 'INGOGA TECHNOLOGIES', category: 'Product', icon: require('../assets/icons/product.svg') },
            { name: 'INSYT AI', category: 'Digital', icon: require('../assets/icons/digital.svg') },    

            { name: 'NABSIL GRAIN BANK LTD', category: 'Green', icon: require('../assets/icons/green.svg') },
            { name: 'NEEM COMPANY LIMITED', category: 'Health', icon: require('../assets/icons/health.svg') },    
            { name: 'RE-BANATEX', category: 'Agriculture', icon: require('../assets/icons/product.svg') },                
            { name: 'SKY360 REAL ESTATE SOLUTION', category: 'Product', icon: require('../assets/icons/product.svg') },
            { name: 'ZAZU MANUFACTURING LTD', category: 'Green', icon: require('../assets/icons/green.svg') }, 
                
            ],
            isVisible: false
        };
    },
    mounted() {
        this.initiativeAnimations();
    },
    methods: {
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
    }
}
</script>

<style>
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
}

.slide-left-enter-from {
    opacity: 0;
    transform: translateX(-50px);
}

.slide-left-enter-to {
    opacity: 1;
    transform: translateX(0);
}

.slide-right-enter-from {
    opacity: 0;
    transform: translateX(50px);
}

.slide-right-enter-to {
    opacity: 1;
    transform: translateX(0);
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.6s ease-in-out;
}

.fade-enter,
.fade-leave-to {
    opacity: 0;
}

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

.fade-slide-left-enter-active {
    transition: all 1s cubic-bezier(0.42, 0, 0.58, 1);
}

.fade-slide-left-enter-from {
    opacity: 0;
    transform: translateX(-80px);
}

.fade-slide-left-enter-to {
    opacity: 1;
    transform: translateX(0);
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