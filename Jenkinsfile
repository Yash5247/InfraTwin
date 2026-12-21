pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        buildDiscarder(logRotator(numToKeepStr: '5'))
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
    }

    environment {
        UV_BIN = '/var/lib/jenkins/.local/bin/uv'
        UV_NO_CACHE = '1'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Security Scan') {
            steps {
                sh 'bash security/scan.sh'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('application/backend') {
                    sh '''
                        "$UV_BIN" venv --python 3.12 --clear
                        "$UV_BIN" pip install -r requirements.txt -r requirements-dev.txt
                    '''
                }
            }
        }

        stage('Code Validation') {
            steps {
                dir('application/backend') {
                    sh '.venv/bin/python -m compileall -q app'
                }
            }
        }

        stage('Automated Testing') {
            steps {
                dir('application/backend') {
                    sh '.venv/bin/python -m pytest -v --junitxml=test-results.xml'
                }
            }

            post {
                always {
                    junit 'application/backend/test-results.xml'
                }
            }
        }

        stage('Build, Scan and Deploy') {
            steps {
                sh '''
                    git rev-parse HEAD | ssh -T \
                    -o BatchMode=yes \
                    -o IdentitiesOnly=yes \
                    -o StrictHostKeyChecking=yes \
                    -o ServerAliveInterval=30 \
                    -o UserKnownHostsFile=/var/lib/jenkins/.ssh/infratwin_known_hosts \
                    -i /var/lib/jenkins/.ssh/infratwin-cd \
                    infratwin-ci@192.168.56.11 deploy
                '''
            }
        }

    }

    post {
        success {
            echo 'InfraTwin CI successful'
        }

        failure {
            echo 'InfraTwin CI failed'
        }

        cleanup {
            deleteDir()
        }
    }
}
