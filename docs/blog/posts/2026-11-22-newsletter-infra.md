---
date: 2026-11-22 21:07:00
slug: newsletter-infra
draft: true
authors:
  - timvink
---

# Selfhosting my newsletter infra

I write this blog mostly for myself, to gather my own thoughts or to share things with my inner circle. But I managed to hit Mailchimp's 350 subscriber limit anyway. The [first paid plan](https://mailchimp.com/pricing/marketing/?currency=EUR) is €18/month, allowing for a very generous maximum.. of 500 subscribers.

Blogging shouldn't be that expensive. Here's how I setup a new stack that costs me about 12 cents per month.

<!-- more -->

## Collecting email

The first component is collecting email subscriptions. When site visitors enter their email and hit 'subscribe', their browser makes a `POST` request to an endpoint. Instead of Mailchimp, I'd need my own.

I have a [beelink ME pro)[https://www.bee-link.com/products/beelink-me-pro] server running at home. But exposing a port to the internet is not a security risk I'm willing to take.

Instead, I setup a serverless function that accepts the `POST` request. It verifies that it's an actual emailadres and then adds the emailaddress to a queue. From there, a job running every 5 minutes on my homelab can read the queue and add it to my subscribers. Unsubscribes follow the same route. 

<add nice infra diagram as svg here>

## Sending email

There's another job running every 5 minutes on my homelab that checks the RSS feed of my blog. If there's a new post, it sends the list of subscribers a templated email. Sending email through an email provider costs ~0.10-0.25 cents / 1000 mails.

## Esay to setup iwth AI

-----

True pay-per-1,000 SMTP with no monthly fee, no approval hassle, and newsletters allowed has basically disappeared.

"Email deliverability, IP reputation, bounce handling, and anti-spam compliance are a massive headache to maintain for a hobby blog"

The reason is pure anti-spam economics: a dirt-cheap, instant-signup relay that allows bulk mail is a magnet for spammers. Providers solve this in one of three ways:
1. Strict manual approval (Amazon SES). 
2. Banning newsletters in the ToS (Scaleway TEM, ZeptoMail).
3. Charging a monthly floor ($9–$20/mo) so spammers can't spin up disposable accounts.

clean, European, zero-subscription setup

In practice, small bloggers almost always fall into one of four camps:

- Ride a generous free tier (Most common). Platforms like Substack (free at any list size, taking 10% only if you charge), beehiiv (free up to 2,500 subscribers), and Kit (free up to 10,000 subscribers) eat the email infrastructure cost completely. You pay nothing, you never touch DNS or SMTP, and the tradeoff is living inside their ecosystem or showing their branding.   
- Pay the ~$9/month "sanity tax." Indie bloggers who want to keep their own website as the canonical home—and hate marketing bloat—usually just pay ~$9/month for a minimalist tool like Buttondown (Markdown-first, clean API, privacy-focused) and never think about SMTP again. 
- Self-host the frontend + bite the bullet on Amazon SES. Developers who refuse to pay SaaS markups run a self-hosted tool (like Listmonk or Ghost) piped through Amazon SES. You suffer through the AWS sandbox approval once, and after that it's pennies a year.
- Just publish an RSS feed. A lot of personal tech blogs don't bother with email at all—they expose an RSS/Atom feed and let readers who want inbox notifications plug it into a reader or an RSS-to-email bridge themselves.
