source "https://rubygems.org"

gem "rails", "~> 8.1.3"
gem "propshaft"
gem "puma", ">= 5.0"
gem "jbuilder"

gem "tzinfo-data", platforms: %i[ windows jruby ]

gem "solid_cache"
gem "solid_queue"
gem "solid_cable"

gem "bootsnap", require: false
gem "kamal", require: false
gem "thruster", require: false
gem "image_processing", "~> 2.0"

gem 'pg'
gem 'turbo-rails'
gem 'stimulus-rails'
gem 'vite_rails'
gem 'haml-rails'
gem 'pagy'
gem 'activerecord-import'

group :development, :test do
  gem "debug", platforms: %i[ mri windows ], require: "debug/prelude"
  gem "bundler-audit", require: false
  gem "brakeman", require: false
  gem "rubocop-rails-omakase", require: false
  gem 'dotenv-rails'
end

group :development do
  gem "web-console"
  gem "html2haml"
  gem 'faker', require: true
end

group :test do
  gem "capybara"
  gem "selenium-webdriver"
end
