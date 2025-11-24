class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="bg-white border-t mt-12">
                <div class="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <div class="text-xl font-bold text-primary mb-2">EA Coach</div>
                        <p class="text-gray-600">Reliable travel across Uganda and East Africa.</p>
                    </div>
                    <div>
                        <div class="font-bold mb-2">Companies</div>
                        <ul class="text-gray-600 space-y-1">
                            <li>Nile Star Buses</li>
                            <li>Gateway Bus Service</li>
                            <li>YnY Coaches</li>
                            <li>Trinity Bus</li>
                            <li>Jaguar Executive Coaches</li>
                            <li>KK Coaches</li>
                            <li>Mash Poa Buses</li>
                        </ul>
                    </div>
                    <div>
                        <div class="font-bold mb-2">Support</div>
                        <ul class="text-gray-600 space-y-1">
                            <li><a href="#why-us" class="hover:text-primary">Why Us</a></li>
                            <li><a href="#dashboard" class="hover:text-primary">Your Bookings</a></li>
                            <li><a href="#admin" class="hover:text-primary">Admin</a></li>
                        </ul>
                    </div>
                </div>
                <div class="text-center text-gray-500 text-sm pb-6">© <span id="year"></span> EA Coach</div>
            </footer>
        `;
        const y = this.querySelector('#year');
        if (y) y.textContent = new Date().getFullYear();
    }
}

customElements.define('custom-footer', CustomFooter);


