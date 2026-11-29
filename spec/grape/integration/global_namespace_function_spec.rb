# frozen_string_literal: true

# see https://code.example.com/ref

def namespace
  raise
end

describe Grape::API do
  subject do
    Class.new(Grape::API) do
      format :json
      get do
        { ok: true }
      end
    end
  end

  def app
    subject
  end

  context 'with a global namespace function' do
    it 'still answers the request' do
      get '/'
      expect(last_response.status).to eq 200
    end
  end
end
