import React from 'react';
import { Leaf, MenuIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/src/lib/utils';
import { services, projects } from '../data';
import { 
    NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink,
    NavigationMenuTrigger, NavigationMenuContent, NavLargeItem, NavGridCard 
} from './ui/navigation-menu';

export function FloatingHeader() {
	const [open, setOpen] = React.useState(false);

	const links = [
		{ label: 'Services', href: '#services' },
		{ label: 'Portfolio', href: '#projects' },
		{ label: 'Process', href: '#process' },
	];

	return (
		<header
			className={cn(
				'fixed top-5 left-1/2 -translate-x-1/2 z-50',
				'w-[calc(100%-2rem)] max-w-7xl rounded-full border shadow-lg transition-all duration-300',
				'bg-[#1f1b16]/80 supports-[backdrop-filter]:bg-[#1f1b16]/80 backdrop-blur-md border-white/10',
			)}
		>
			<nav className="mx-auto flex items-center justify-between p-2">
				<div className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-1">
					<Leaf className="size-5 text-white" />
					<p className="font-semibold text-lg text-white tracking-tight">Oakline</p>
				</div>
				<div className="hidden items-center gap-1 md:flex">
					<NavigationMenu>
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="text-white hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white focus:bg-white/10 focus:text-white bg-transparent rounded-full px-6 py-2">
									Services
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid w-[600px] grid-cols-2 p-4 gap-4">
										{services.slice(0, 4).map((service) => (
											<NavLargeItem 
												key={service.title} 
												link={{
													title: service.title,
													description: service.description,
													icon: service.icon,
													href: '#services'
												}} 
												className="rounded-xl border-[var(--color-brand-border)] hover:bg-[var(--color-brand-bg)]"
											/>
										))}
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="text-white hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white focus:bg-white/10 focus:text-white bg-transparent rounded-full px-6 py-2">
									Portfolio
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid w-[400px] grid-cols-1 p-4 gap-3">
										{projects.map((project) => (
											<NavGridCard 
												key={project.name}
												link={{
													title: project.name,
													description: project.shortDescription,
													href: '#projects'
												}}
											/>
										))}
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuLink
									href="#process"
									className={cn(
										buttonVariants({ variant: 'ghost', size: 'sm' }),
										'text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white rounded-full bg-transparent flex-row px-6 py-2',
									)}
								>
									Process
								</NavigationMenuLink>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>
				<div className="flex items-center gap-2">
                    <a href="#contact" className="bg-[var(--color-brand-primary)] text-[var(--color-brand-surface)] hover:bg-[var(--color-brand-primary-light)] hidden md:flex rounded-full px-8 py-3 text-base font-semibold transition-all shadow-md">
                        Book Consultation
                    </a>
					<Sheet open={open} onOpenChange={setOpen}>
						<Button
							size="icon"
							variant="ghost"
							onClick={() => setOpen(!open)}
							className="md:hidden text-white hover:bg-white/10 rounded-full"
						>
							<MenuIcon className="size-5" />
						</Button>
						<SheetContent
							className="bg-[#fcf8f1] border-l-[#d8cebe] gap-0 sm:max-w-xs"
							showClose={true}
							side="right"
						>
							<div className="grid gap-y-4 overflow-y-auto px-4 pt-12 pb-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Leaf className="size-6 text-[#1f1b16]" />
                                    <p className="font-semibold text-xl text-[#1f1b16]">Oakline</p>
                                </div>
								{links.map((link) => (
									<a
                                        key={link.label}
										className={cn(buttonVariants({
											variant: 'ghost',
											className: 'justify-start text-lg text-[#1f1b16] rounded-xl',
										}))}
										href={link.href}
                                        onClick={() => setOpen(false)}
									>
										{link.label}
									</a>
								))}
							</div>
							<SheetFooter className="px-4 pb-4">
								<a href="#contact" onClick={() => setOpen(false)} className="w-full text-center bg-[#1f1b16] text-[#f5efe6] hover:bg-[#1f1b16]/90 px-6 py-3 rounded-xl font-semibold transition-colors">
                                    Book Consultation
                                </a>
							</SheetFooter>
						</SheetContent>
					</Sheet>
				</div>
			</nav>
		</header>
	);
}
