pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  environment { IMAGE = "task-tracker:${env.BUILD_NUMBER}" }

  stages {
    stage('Lint and unit tests') {
      steps {
        sh 'docker build --target builder -t task-tracker:ci .'
        sh 'docker run --rm task-tracker:ci sh -c "npm run lint && npm test"'
      }
    }
    stage('Build image') {
      steps { sh 'docker build -t $IMAGE .' }
    }
    stage('Browser tests') {
      steps {
        sh 'docker build --target e2e -t task-tracker:e2e .'
        sh 'docker run -d --name tt-e2e --network kind $IMAGE'
        sh 'sleep 5'
        sh 'docker run --rm --network kind -e BASE_URL=http://tt-e2e:3000 task-tracker:e2e npx playwright test'
      }
    }
    stage('Deploy') {
      steps {
        sh 'kind load docker-image $IMAGE --name learning'
        sh 'sed -i "s|image: task-tracker:.*|image: $IMAGE|" k8s/deployment.yaml'
        sh 'kubectl apply -f k8s/'
        sh 'kubectl rollout status deployment/task-tracker --timeout=120s || (kubectl rollout undo deployment/task-tracker && exit 1)'
      }
    }
  }

  post {
    always { sh 'docker rm -f tt-e2e || true' }
  }
}