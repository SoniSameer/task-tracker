pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  environment { IMAGE = "isameersoni/task-tracker:${env.BUILD_NUMBER}" }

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
    stage('Push image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
          sh '''
            set -e
            trap 'docker logout' EXIT
            echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
            docker push $IMAGE
          '''
        }
      }
    }
    stage('Deploy') {
      steps {
        withCredentials([sshUserPrivateKey(credentialsId: 'ec2-ssh-key', keyFileVariable: 'KEY')]) {
          sh '''
            set -e
            OPTS="-i $KEY -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=/var/jenkins_home/known_hosts"

            # 1. put the new image name in the YAML and send the files
            sed -i "s|image: .*task-tracker:.*|image: $IMAGE|" k8s/deployment.yaml
            scp $OPTS k8s/*.yaml ubuntu@$EC2_HOST:k8s/

            # 2. switch over, and go back if it fails
            ssh $OPTS ubuntu@$EC2_HOST "sudo k3s kubectl apply -f k8s/ && { sudo k3s kubectl rollout status deployment/task-tracker --timeout=120s || { sudo k3s kubectl rollout undo deployment/task-tracker; exit 1; }; }"
          '''
        }
      }
    }
  }

  post {
    always { sh 'docker rm -f tt-e2e || true' }
  }
}