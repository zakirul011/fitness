(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});

	
	/*=========================
	magnificPopup image JS
	===========================*/
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});

	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.about-gallery-item a').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});

	/*=========================
	team-slider
	===========================*/
	$('.team-slider').slick({
		slidesToShow: 4,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 4,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 2,
				}
			}
		]
	});

	/*=========================
	deal-slider
	===========================*/
	$('.deal-slider').slick({
		slidesToShow: 2,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	testimony-slider
	===========================*/
	$('.testimony-slider').slick({
		slidesToShow: 3,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	brand-slider
	===========================*/
	$('.brand-slider').slick({
		slidesToShow: 6,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 6,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 5,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 4,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 3,
				}
			}
		]
	});

	/*=========================
	about-gallery-slider
	===========================*/
	$('.about-gallery-slider').slick({
		slidesToShow: 6,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 6,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 5,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 4,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 3,
				}
			}
		]
	});

	/*=========================
	related-product-slider
	===========================*/
	$('.related-product-slider').slick({
		slidesToShow: 3,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	blog-video-slider
	===========================*/
	$('.blog-video-slider').slick({
		slidesToShow: 4,
		slidesToScroll: 1,
		dots: true,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',
		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 4,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 2,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});

	/*=========================
	testimony-slider
	===========================*/
	$('.about-testimony-imgs').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		fade: true,
		asNavFor: '.about-testimony-slider',
	});
	$('.about-testimony-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: true,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-long-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-long-arrow-right"></i></button>',
		asNavFor: '.about-testimony-imgs',
	});


	// single-shop-slider
	$('.single-shop-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
	});

	
   // price range
   $(document).ready(function () {
	if (document.getElementById("slider-range") != null) {
	   $(".noUi-handle").on("click", function () {
		  $(this).width(50);
	   });
	   var rangeSlider = document.getElementById("slider-range");
	   var moneyFormat = wNumb({
		  decimals: 0,
		  thousand: ",",
		  prefix: "$",
	   });
	   noUiSlider.create(rangeSlider, {
		  start: [18, 50],
		  step: 1,
		  range: {
			 min: [10],
			 max: [100],
		  },
		  format: moneyFormat,
		  connect: true,
	   });

	   // Set visual min and max values and also update value hidden form inputs
	   rangeSlider.noUiSlider.on("update", function (values, handle) {
		  document.getElementById("slider-range-value1").innerHTML =
			 values[0];
		  document.getElementById("slider-range-value2").innerHTML =
			 values[1];
		  document.getElementsByName("min-value").value = moneyFormat.from(
			 values[0]
		  );
		  document.getElementsByName("max-value").value = moneyFormat.from(
			 values[1]
		  );
	   });
	}
 });


//  product-view change
const productViewLink = document.querySelectorAll('.shop-product-view li')
productViewLink.forEach(link => {
	let wrap = document.querySelector('.shop-product-content')
	link.addEventListener('click', ()=>{
		for (let i = 0; i < productViewLink.length; i++) {
			productViewLink[i].classList.remove('active')		
		}
		link.classList.add('active')
		if (link.contains(link.querySelector('.fa-th-list'))) {
			wrap.classList.add('list-view')
		}else{			
			wrap.classList.remove('list-view')
		}
	})
});

    // select sibling child
    const selectableList = document.querySelectorAll(".singe-shop-info-list li");
    selectableList.forEach((list) => {
        list.addEventListener("click", () => {
            let sibling = list.parentElement.children;
			for (let i = 0; i < sibling.length; i++) {
				sibling[i].classList.remove("active");
			}
			list.classList.add("active");
        });
    });

	// qty
	const qty = document.querySelectorAll('.qty')
	qty.forEach(wrap => {
		let up = wrap.querySelector('.qty-up')
		let down = wrap.querySelector('.qty-down')
		let input = wrap.querySelector('input')
		input.defaultValue = input.value
		up.addEventListener('click', ()=>{
			input.value++;
			input.defaultValue = input.value
		})
		down.addEventListener('click', ()=>{
			input.value--;
			input.defaultValue = input.value
		})
	});

	// back to top 
	const backTop = document.querySelectorAll('.back-top')
	backTop.forEach(btn => {
		btn.addEventListener('click', (e)=>{
			e.preventDefault();
			document.body.scrollTop = 0;
			document.documentElement.scrollTop = 0;
		})
	});

	    // sidebar menu clicking event
		const sidebarMenuLink = document.querySelectorAll(
			".sidebar-menu ul li.has-child"
		);
		const resBar = document.querySelectorAll(
			".humberger-bar, .sidebar-slide-overlay"
		);
		const resBarLink = document.querySelectorAll(
			".sidebar-menu ul li:not(.has-child)"
		);
	
		sidebarMenuLink.forEach((link) => {
			link.addEventListener("click", () => {
				let submenu = document.querySelector(".submenu");
				link.classList.toggle("active");
				submenu.classList.toggle("active");
				if (submenu.style.maxHeight) {
					submenu.style.maxHeight = null;
				} else {
					submenu.style.maxHeight = submenu.scrollHeight + 10 + "px";
				}
			});
		});
		resBar.forEach((btn) => {
			btn.addEventListener("click", () => {
				sidebarMenuAction();
			});
		});
		resBarLink.forEach((link) => {
			link.addEventListener("click", () => {
				sidebarMenuAction();
			});
		});
		function sidebarMenuAction() {
			for (let i = 0; i < resBar.length; i++) {
				resBar[i].classList.toggle("active");
			}
			document.querySelector(".sidebar-slide").classList.toggle("active");
		}


		// custom tab
		tabFunc(document.querySelectorAll('.fitness-links li'), document.querySelectorAll('.fitness-tab '))
		tabFunc(document.querySelectorAll('.single-shop-detail-link li'), document.querySelectorAll('.single-shop-detail-tab'))

		function tabFunc(tabLinks, tabs) {
			tabLinks.forEach((link, index) => {
				link.addEventListener('click', ()=>{
					for (let i = 0; i < tabLinks.length; i++) {
						tabLinks[i].classList.remove('active')
						tabs[i].classList.remove('active')
					}
					link.classList.add('active')
					tabs[index].classList.add('active')
				})
			});
		}

	// applyLergestheight
	window.addEventListener('load',()=>{
		// applyLergestheight(document.querySelectorAll('.contact-card'))
		applyLergestheight(document.querySelectorAll('.testimony-slide'))
	})
	window.addEventListener('resize',()=>{
		// applyLergestheight(document.querySelectorAll('.contact-card'))
		applyLergestheight(document.querySelectorAll('.testimony-slide'))
	})
	function applyLergestheight(items) {
		const itemheight = []
		items.forEach(item => {
			console.log(item.children[0].getBoundingClientRect().height);
			itemheight.push(item.children[0].getBoundingClientRect().height)
		});
		items.forEach(item => {
			item.style.height = Math.max.apply(null, itemheight) + 'px'
		});
	}

	// sticky
	var wind = $(window);
	var sticky = $('.header-area');
	var holder = $('.header-holder');
	var humbergerBar = $('.humberger-bar');
	wind.on('load', function () {
		holder.css('height', sticky.height())
		humbergerBar.css('bottom', ($('.header-main').height()) / 2)
	});
	wind.on('scroll', function () {
		holder.css('height', sticky.height())
		humbergerBar.css('bottom', ($('.header-main').height()) / 2)
	});
	wind.on('scroll', function () {
		var scroll = wind.scrollTop();
		if (scroll < 150) {
			sticky.removeClass('sticky');
		} else {
			sticky.addClass('sticky');
		}
	});


	
   // niceSelect
   $("select").niceSelect();

	/*=========================
	SCROLL-UP JS
	===========================*/
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 300, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 200, // Animation in speed (ms)
		animationOutSpeed: 200, // Animation out speed (ms)
		scrollText: '<i class="fal fa-long-arrow-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});

	// skrollr activation
	var s = skrollr.init({
		forceHeight: false,
		smoothScrollingDuration: 500,
	});
	if (s.isMobile()) {
			s.destroy();
	}

		
	// One Page Nav
	var top_offset = $('.header-area').height() - 170;
	$('.mainmenu ul, .sidebar-menu ul').onePageNav({
		scrollOffset: top_offset,
	});

	
})(jQuery);