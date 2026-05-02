# frozen_string_literal: true

class BooksController < ApplicationController
  include Pagy::Method

  def index
    @pagy, @books = pagy(Book.all)

    respond_to do |format|
      format.html
      format.turbo_stream
    end
  end

  def show
    @book = Book.find_by!(id: params[:id])

    respond_to do |format|
      format.turbo_stream
    end
  end
end
